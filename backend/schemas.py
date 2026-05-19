from pydantic import BaseModel
from typing import List, Optional, Any

# ── Chat ──────────────────────────────────────────────────────────────────────
class UserRequest(BaseModel):
    message: str
    user_id: Optional[str] = None

class WorkflowResponse(BaseModel):
    intent: dict
    provider_list: list
    selected: dict
    booking: dict
    follow_up: dict
    logs: list
    booking_id: Optional[str] = None

# ── Auth ──────────────────────────────────────────────────────────────────────
class UserSignup(BaseModel):
    fullName: str
    email: str
    phone: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

# ── Provider ──────────────────────────────────────────────────────────────────
class ProviderCreate(BaseModel):
    name: str
    age: int
    password: str
    email: str
    phone: str
    city: str
    area: str
    category: str
    experience: int
    skills: str
    hourly_rate: float
    availability: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    bio: Optional[str] = None
    profile_image: Optional[str] = None

# ── Booking ───────────────────────────────────────────────────────────────────
class BookingCreate(BaseModel):
    user_id: str
    provider_id: str
    service_type: str
    location: str
    scheduled_time: str
