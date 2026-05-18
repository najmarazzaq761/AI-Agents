from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class UserRequest(BaseModel):
    message: str

class WorkflowResponse(BaseModel):
    intent: dict
    provider_list: list
    selected: dict
    booking: dict
    follow_up: dict
    logs: list

class ProviderCreate(BaseModel):
    name: str
    age: int
    email: str
    phone: str
    city: str
    area: str
    category: str
    experience: int
    skills: str
    hourly_rate: float
    availability: str
    profile_image: Optional[str] = None
    bio: Optional[str] = None
