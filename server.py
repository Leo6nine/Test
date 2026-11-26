"""
CoachPulse Dedicated FastAPI & Stripe Backend Server
Run with: uvicorn server:app --reload --port 5000
"""

import os
import json
from typing import Optional, List
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI(title="CoachPulse REST API", version="1.0.0")

# CORS middleware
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
                return json.load(f)
        except Exception:
            pass
    return {"users": [], "bookings": [], "receipts": []}

def write_db(data):
    with open(DB_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

# Models
class UserAuthRequest(BaseModel):
    name: Optional[str] = None
    email: str
    password: Optional[str] = None
    role: Optional[str] = "client"

class BookingRequest(BaseModel):
    trainerId: str
    trainerName: str
    sessionType: str
    price: float
    date: str
    slot: str
    clientName: str
    clientEmail: str
    clientGoal: Optional[str] = "Fitness"
    paymentStatus: Optional[str] = "Confirmed"

class PaymentIntentRequest(BaseModel):
    amount: int  # in cents
    currency: Optional[str] = "usd"
    trainerId: Optional[str] = None
    sessionType: Optional[str] = None
    clientEmail: Optional[str] = None

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "CoachPulse FastAPI Backend",
        "version": "1.0.0"
    }

@app.post("/api/auth/register")
def register_user(req: UserAuthRequest):
    db = read_db()
    for u in db.get("users", []):
        if u.get("email", "").lower() == req.email.lower():
            raise HTTPException(status_code=400, detail="User already registered")

    new_user = {
        "id": f"user-{len(db.get('users', [])) + 1}",
        "name": req.name,
        "email": req.email.lower(),
        "role": req.role or "client",
        "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
    }
    db.setdefault("users", []).append(new_user)
    write_db(db)
    return {"user": new_user, "token": f"token_{new_user['id']}"}

@app.post("/api/auth/login")
def login_user(req: UserAuthRequest):
    db = read_db()
    user = next((u for u in db.get("users", []) if u.get("email", "").lower() == req.email.lower()), None)
    if not user:
        role = "trainer" if "coach" in req.email.lower() else "client"
        name = req.name if req.name else req.email.split("@")[0].title()
        user = {
            "id": f"user-{len(db.get('users', [])) + 1}",
            "name": name,
            "email": req.email.lower(),
            "role": role,
            "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
        }
        db.setdefault("users", []).append(user)
        write_db(db)
    return {"user": user, "token": f"token_{user['id']}"}

@app.get("/api/trainers")
def get_trainers():
    db = read_db()
    return {"trainers": db.get("trainers", [])}

@app.post("/api/trainers", status_code=201)
async def create_trainer(request: Request):
    trainer_data = await request.json()
    if not trainer_data.get("name") or not trainer_data.get("rate"):
        raise HTTPException(status_code=400, detail="Name and hourly rate are required")
    db = read_db()
    db.setdefault("trainers", []).insert(0, trainer_data)
    write_db(db)
    return {"message": "Trainer added successfully", "trainer": trainer_data}

@app.get("/api/bookings")
def get_bookings():
    db = read_db()
    return {"bookings": db.get("bookings", [])}

@app.post("/api/bookings")
def create_booking(booking: BookingRequest):
    db = read_db()
    item = booking.model_dump() if hasattr(booking, "model_dump") else booking.dict()
    item["id"] = f"book-{len(db.get('bookings', [])) + 1}"
    db.setdefault("bookings", []).insert(0, item)
    write_db(db)
    return {"booking": item}

@app.post("/api/checkout/create-payment-intent")
def create_payment_intent(req: PaymentIntentRequest):
    if req.amount <= 0:
        raise HTTPException(status_code=400, detail="Valid amount in cents is required")
    # Simulated Stripe clientSecret / PaymentIntent response
    return {
        "clientSecret": f"pi_secret_{req.amount}",
        "paymentIntentId": f"pi_{req.amount}",
        "amount": req.amount,
        "currency": req.currency
    }

# Serve static frontend
app.mount("/", StaticFiles(directory=os.path.dirname(__file__), html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="0.0.0.0", port=5000, reload=True)
