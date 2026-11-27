"""
CoachPulse Dedicated FastAPI & Stripe Backend Server
Run with: uvicorn server:app --reload --port 5000
"""

import os
import json
import time
import hmac
import base64
import hashlib
import secrets
import urllib.request
import urllib.parse
import urllib.error
from typing import Optional
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

JWT_SECRET = os.getenv("JWT_SECRET", "coachpulse_dev_secret_change_in_prod")
STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY", "")
STRIPE_PUBLISHABLE_KEY = os.getenv("STRIPE_PUBLISHABLE_KEY", "pk_test_sample")
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "").strip()


def is_google_configured() -> bool:
    return bool(
        GOOGLE_CLIENT_ID
        and "your_google_client_id" not in GOOGLE_CLIENT_ID
        and ".apps.googleusercontent.com" in GOOGLE_CLIENT_ID
    )

app = FastAPI(title="CoachPulse REST API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_FILE = os.path.join(os.path.dirname(__file__), "data.json")


def read_db():
    if os.path.exists(DB_FILE):
        try:
            with open(DB_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                data.setdefault("users", [])
                data.setdefault("trainers", [])
                data.setdefault("bookings", [])
                data.setdefault("receipts", [])
                data.setdefault("community", [])
                data.setdefault("chats", {})
                return data
        except Exception:
            pass
    return {"users": [], "trainers": [], "bookings": [], "receipts": [], "community": [], "chats": {}}


def write_db(data):
    with open(DB_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


# -------------------------------------------------------------------
# CRYPTO & JWT HELPERS
# -------------------------------------------------------------------
def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    derived = hashlib.scrypt(password.encode("utf-8"), salt=salt.encode("utf-8"), n=16384, r=8, p=1, dklen=64)
    return f"{salt}:{derived.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    if not stored_hash or ":" not in stored_hash:
        return False
    salt, key_hex = stored_hash.split(":", 1)
    derived = hashlib.scrypt(password.encode("utf-8"), salt=salt.encode("utf-8"), n=16384, r=8, p=1, dklen=64)
    return hmac.compare_digest(derived.hex(), key_hex)


def _b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def sign_jwt(payload: dict, expires_in_sec: int = 60 * 60 * 24 * 7) -> str:
    header = _b64url(json.dumps({"alg": "HS256", "typ": "JWT"}).encode("utf-8"))
    body_obj = {**payload, "exp": int(time.time()) + expires_in_sec}
    body = _b64url(json.dumps(body_obj).encode("utf-8"))
    sig = hmac.new(JWT_SECRET.encode("utf-8"), f"{header}.{body}".encode("utf-8"), hashlib.sha256).digest()
    return f"{header}.{body}.{_b64url(sig)}"


def verify_jwt(token: str) -> Optional[dict]:
    if not token or token.count(".") != 2:
        return None
    header, body, sig = token.split(".")
    expected = _b64url(hmac.new(JWT_SECRET.encode("utf-8"), f"{header}.{body}".encode("utf-8"), hashlib.sha256).digest())
    if not hmac.compare_digest(sig, expected):
        return None
    try:
        padded = body + "=" * (-len(body) % 4)
        decoded = json.loads(base64.urlsafe_b64decode(padded.encode("ascii")).decode("utf-8"))
        if decoded.get("exp", 0) < int(time.time()):
            return None
        return decoded
    except Exception:
        return None


def sanitize_user(user: dict) -> dict:
    return {k: v for k, v in user.items() if k != "passwordHash"}


# Models
class UserAuthRequest(BaseModel):
    name: Optional[str] = None
    email: str
    password: Optional[str] = None
    role: Optional[str] = "client"
    isDemo: Optional[bool] = False


class GoogleAuthRequest(BaseModel):
    credential: Optional[str] = None
    accessToken: Optional[str] = None
    role: Optional[str] = "client"


class BookingRequest(BaseModel):
    id: Optional[str] = None
    trainerId: str
    trainerName: str
    trainerTitle: Optional[str] = None
    trainerImage: Optional[str] = None
    sessionType: str
    price: float
    date: str
    slot: str
    clientName: str
    clientEmail: str
    clientGoal: Optional[str] = "Fitness"
    paymentStatus: Optional[str] = "Confirmed"
    transactionId: Optional[str] = None
    amountPaid: Optional[float] = None
    receiptId: Optional[str] = None
    createdAt: Optional[str] = None


class PaymentIntentRequest(BaseModel):
    amount: int  # in cents
    currency: Optional[str] = "usd"
    trainerId: Optional[str] = None
    sessionType: Optional[str] = None
    clientEmail: Optional[str] = None


@app.get("/api/health")
def health_check():
    stripe_live = bool(
        STRIPE_SECRET_KEY and STRIPE_SECRET_KEY.startswith("sk_") and "your_stripe" not in STRIPE_SECRET_KEY
    )
    google_live = is_google_configured()
    return {
        "status": "healthy",
        "service": "CoachPulse FastAPI Backend",
        "version": "2.0.0",
        "stripeConfigured": stripe_live,
        "googleConfigured": google_live,
        "googleClientId": GOOGLE_CLIENT_ID if google_live else None,
    }


def _fetch_json_url(url: str, headers: Optional[dict] = None) -> dict:
    req = urllib.request.Request(url, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raise HTTPException(status_code=401, detail="Google token verification failed") from exc
    except Exception as exc:
        raise HTTPException(status_code=502, detail="Unable to verify Google credentials") from exc


def verify_google_credentials(credential: Optional[str], access_token: Optional[str]) -> dict:
    if credential:
        data = _fetch_json_url(
            f"https://oauth2.googleapis.com/tokeninfo?id_token={urllib.parse.quote(credential)}"
        )
        if not data.get("email") or data.get("aud") != GOOGLE_CLIENT_ID:
            raise HTTPException(status_code=401, detail="Google Client ID mismatch or invalid token")
        if str(data.get("email_verified")).lower() != "true":
            raise HTTPException(status_code=401, detail="Google email is not verified")
        return {
            "sub": data.get("sub"),
            "email": data["email"],
            "name": data.get("name") or data["email"].split("@")[0],
            "picture": data.get("picture", ""),
        }

    if access_token:
        info = _fetch_json_url(
            f"https://oauth2.googleapis.com/tokeninfo?access_token={urllib.parse.quote(access_token)}"
        )
        token_aud = info.get("aud") or info.get("azp")
        if token_aud != GOOGLE_CLIENT_ID:
            raise HTTPException(status_code=401, detail="Invalid Google access token")
        user_info = _fetch_json_url(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            headers={"Authorization": f"Bearer {access_token}"},
        )
        if not user_info.get("email") or not user_info.get("email_verified"):
            raise HTTPException(status_code=401, detail="Unable to verify Google account profile")
        return {
            "sub": user_info.get("sub"),
            "email": user_info["email"],
            "name": user_info.get("name") or user_info["email"].split("@")[0],
            "picture": user_info.get("picture", ""),
        }

    raise HTTPException(status_code=400, detail="Missing Google credential or access token")


@app.post("/api/auth/register", status_code=201)
def register_user(req: UserAuthRequest):
    if not req.name or not req.password or len(req.password) < 6:
        raise HTTPException(status_code=400, detail="Name, email, and password (min 6 characters) are required")
    db = read_db()
    email_norm = req.email.lower().strip()
    for u in db["users"]:
        if u.get("email", "").lower() == email_norm:
            raise HTTPException(status_code=409, detail="User already exists with this email")

    new_user = {
        "id": f"user-{int(time.time() * 1000)}",
        "name": req.name.strip(),
        "email": email_norm,
        "role": "trainer" if req.role == "trainer" else "client",
        "passwordHash": hash_password(req.password),
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    }
    db["users"].append(new_user)
    write_db(db)
    token = sign_jwt({"id": new_user["id"], "email": new_user["email"], "role": new_user["role"]})
    return {"user": sanitize_user(new_user), "token": token}


@app.post("/api/auth/login")
def login_user(req: UserAuthRequest):
    db = read_db()
    email_norm = req.email.lower().strip()
    user = next((u for u in db["users"] if u.get("email", "").lower() == email_norm), None)
    if not user:
        raise HTTPException(status_code=401, detail="No account found with this email. Please create an account.")

    is_seeded_demo = email_norm in ("alex@example.com", "elena@coachpulse.com")
    if req.isDemo and is_seeded_demo:
        token = sign_jwt({"id": user["id"], "email": user["email"], "role": user["role"]})
        return {"user": sanitize_user(user), "token": token}

    if not user.get("passwordHash"):
        if user.get("authProvider") == "google":
            raise HTTPException(status_code=401, detail="This account uses Google Sign-In. Please click Continue with Google.")
        if not req.password or len(req.password) < 4:
            raise HTTPException(status_code=401, detail="Invalid email or password")
        user["passwordHash"] = hash_password(req.password)
        write_db(db)
    elif not req.password or not verify_password(req.password, user["passwordHash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = sign_jwt({"id": user["id"], "email": user["email"], "role": user["role"]})
    return {"user": sanitize_user(user), "token": token}


@app.post("/api/auth/google")
def google_login(req: GoogleAuthRequest):
    if not is_google_configured():
        raise HTTPException(
            status_code=503,
            detail="Google Sign-In is not configured on this server. Set GOOGLE_CLIENT_ID in .env.",
        )

    profile = verify_google_credentials(req.credential, req.accessToken)
    db = read_db()
    email_norm = profile["email"].lower().strip()
    user = next(
        (
            u
            for u in db["users"]
            if (profile.get("sub") and u.get("googleSub") == profile["sub"])
            or u.get("email", "").lower() == email_norm
        ),
        None,
    )

    if user:
        user["googleSub"] = profile.get("sub") or user.get("googleSub")
        user["authProvider"] = user.get("authProvider") or "google"
        user["emailVerified"] = True
        if profile.get("picture") and (not user.get("avatar") or "unsplash.com" in user["avatar"]):
            user["avatar"] = profile["picture"]
        if profile.get("name") and not user.get("name"):
            user["name"] = profile["name"]
    else:
        user = {
            "id": f"user-{int(time.time() * 1000)}",
            "name": profile["name"],
            "email": email_norm,
            "role": "trainer" if req.role == "trainer" else "client",
            "avatar": profile.get("picture")
            or "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
            "authProvider": "google",
            "googleSub": profile.get("sub"),
            "emailVerified": True,
        }
        db["users"].append(user)

    write_db(db)
    token = sign_jwt({"id": user["id"], "email": user["email"], "role": user["role"]})
    return {"user": sanitize_user(user), "token": token}


@app.get("/api/auth/me")
def get_me(request: Request):
    auth = request.headers.get("authorization", "")
    if not auth.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized")
    claims = verify_jwt(auth[7:].strip())
    if not claims:
        raise HTTPException(status_code=401, detail="Invalid token")
    db = read_db()
    user = next((u for u in db["users"] if u.get("id") == claims.get("id")), None)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"user": sanitize_user(user)}


@app.get("/api/trainers")
def get_trainers():
    db = read_db()
    return {"trainers": db["trainers"]}


@app.post("/api/trainers", status_code=201)
async def create_trainer(request: Request):
    trainer_data = await request.json()
    if not trainer_data.get("name") or not trainer_data.get("rate"):
        raise HTTPException(status_code=400, detail="Name and hourly rate are required")
    db = read_db()
    db["trainers"].insert(0, trainer_data)
    write_db(db)
    return {"message": "Trainer added successfully", "trainer": trainer_data}


@app.get("/api/bookings")
def get_bookings():
    db = read_db()
    return {"bookings": db["bookings"]}


@app.post("/api/bookings", status_code=201)
def create_booking(booking: BookingRequest):
    db = read_db()
    item = booking.model_dump() if hasattr(booking, "model_dump") else booking.dict()
    item["id"] = item.get("id") or f"book-{int(time.time() * 1000)}"
    if not any(b.get("id") == item["id"] for b in db["bookings"]):
        db["bookings"].insert(0, item)
        write_db(db)
    return {"booking": item}


@app.delete("/api/bookings/{booking_id}")
def delete_booking(booking_id: str):
    db = read_db()
    before = len(db["bookings"])
    db["bookings"] = [b for b in db["bookings"] if b.get("id") != booking_id]
    if len(db["bookings"]) != before:
        write_db(db)
    return {"deleted": len(db["bookings"]) != before, "id": booking_id}


@app.get("/api/receipts")
def get_receipts():
    db = read_db()
    return {"receipts": db["receipts"]}


@app.post("/api/receipts", status_code=201)
async def create_receipt(request: Request):
    receipt = await request.json()
    if not receipt.get("transactionId"):
        raise HTTPException(status_code=400, detail="Valid receipt with transactionId is required")
    db = read_db()
    if not any(r.get("id") == receipt.get("id") for r in db["receipts"]):
        db["receipts"].insert(0, receipt)
        write_db(db)
    return {"receipt": receipt}


@app.get("/api/community")
def get_community():
    db = read_db()
    return {"posts": db["community"]}


@app.post("/api/community", status_code=201)
async def create_community_post(request: Request):
    post = await request.json()
    if not post.get("text"):
        raise HTTPException(status_code=400, detail="Post text is required")
    db = read_db()
    if not any(p.get("id") == post.get("id") for p in db["community"]):
        db["community"].insert(0, post)
        write_db(db)
    return {"post": post}


@app.post("/api/community/{post_id}/cheer")
async def cheer_community_post(post_id: str, request: Request):
    body = await request.json()
    db = read_db()
    post = next((p for p in db["community"] if p.get("id") == post_id), None)
    if post:
        if isinstance(body.get("likes"), int):
            post["likes"] = body["likes"]
        if isinstance(body.get("likedByMe"), bool):
            post["likedByMe"] = body["likedByMe"]
        write_db(db)
    return {"post": post}


@app.get("/api/chats/{trainer_id}")
def get_chats(trainer_id: str):
    db = read_db()
    return {"messages": db["chats"].get(trainer_id, [])}


@app.post("/api/chats/{trainer_id}", status_code=201)
async def post_chat(trainer_id: str, request: Request):
    body = await request.json()
    if not body.get("text"):
        raise HTTPException(status_code=400, detail="Message text is required")
    db = read_db()
    msgs = db["chats"].setdefault(trainer_id, [])
    msgs.append({"from": body.get("from", "client"), "text": body["text"]})
    write_db(db)
    return {"messages": msgs}


@app.post("/api/checkout/create-payment-intent")
def create_payment_intent(req: PaymentIntentRequest):
    if req.amount <= 0:
        raise HTTPException(status_code=400, detail="Valid amount in cents is required")
    return {
        "clientSecret": f"simulated_pi_secret_{req.amount}",
        "paymentIntentId": f"pi_{req.amount}",
        "mode": "test_simulation",
        "publishableKey": STRIPE_PUBLISHABLE_KEY,
        "amount": req.amount,
        "currency": req.currency
    }


# Serve static frontend
app.mount("/", StaticFiles(directory=os.path.dirname(__file__), html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="0.0.0.0", port=5000, reload=True)
