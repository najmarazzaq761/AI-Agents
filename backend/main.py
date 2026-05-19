from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from database import get_google_sheet, init_sheets
import schemas
from agents import AntigravityOrchestrator
import uuid
import datetime
import traceback
import hashlib
import jwt
from core.config import settings

app = FastAPI(title="Agentic Service Booking AI")
security = HTTPBearer(auto_error=False)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Startup ────────────────────────────────────────────────────────────────────
@app.on_event("startup")
def startup_event():
    sheet = get_google_sheet()
    if sheet:
        init_sheets(sheet)
        print("Google Sheets DB initialized successfully.")
    else:
        print("WARNING: Could not connect to Google Sheets DB.")

# ── Health ─────────────────────────────────────────────────────────────────────
@app.get("/")
def read_root():
    return {"message": "Antigravity Agentic Service Backend is running.", "status": "healthy"}

# ── Auth Helpers ───────────────────────────────────────────────────────────────
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_token(user_data: dict) -> str:
    payload = {**user_data, "exp": datetime.datetime.utcnow() + datetime.timedelta(days=7)}
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        return None
    try:
        return jwt.decode(credentials.credentials, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    except:
        return None

# ── Auth Routes ────────────────────────────────────────────────────────────────
@app.post("/api/auth/signup", response_model=schemas.Token)
def signup(user: schemas.UserSignup):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database unavailable")
    try:
        ws = sheet.worksheet("Users")
        records = ws.get_all_records()
        if any(r.get("email") == user.email for r in records):
            raise HTTPException(status_code=400, detail="Email already registered")
        user_id = str(uuid.uuid4())
        now = datetime.datetime.utcnow().isoformat()
        ws.append_row([user_id, user.fullName, user.email, user.phone, hash_password(user.password), now])
        user_data = {"userId": user_id, "fullName": user.fullName, "email": user.email}
        return {"access_token": create_token(user_data), "token_type": "bearer", "user": user_data}
    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/auth/login", response_model=schemas.Token)
def login(credentials: schemas.UserLogin):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database unavailable")
    try:
        ws_users = sheet.worksheet("Users")
        user = next((r for r in ws_users.get_all_records() if r.get("email") == credentials.email
                     and str(r.get("passwordHash")) == hash_password(credentials.password)), None)
        
        if not user:
            ws_providers = sheet.worksheet("Providers")
            provider = next((r for r in ws_providers.get_all_records() if r.get("email") == credentials.email
                             and str(r.get("passwordHash")) == hash_password(credentials.password)), None)
            if provider:
                user = {
                    "userId": provider.get("providerId") or provider.get("ID"),
                    "fullName": provider.get("fullName") or provider.get("Name"),
                    "email": provider.get("email")
                }
        
        if not user:
            raise HTTPException(status_code=401, detail="Invalid email or password")
            
        user_data = {"userId": user["userId"], "fullName": user["fullName"], "email": user["email"]}
        return {"access_token": create_token(user_data), "token_type": "bearer", "user": user_data}
    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

# ── Chat / Orchestration ───────────────────────────────────────────────────────
@app.post("/api/chat", response_model=schemas.WorkflowResponse)
def handle_chat(request: schemas.UserRequest, current_user=Depends(get_current_user)):
    session_id = str(uuid.uuid4())
    user_id = (current_user or {}).get("userId", "anonymous")
    sheet = get_google_sheet()
    orchestrator = AntigravityOrchestrator(sheet, session_id, user_id)
    try:
        response = orchestrator.process_request(request.message)
        return response
    except Exception as e:
        tb = traceback.format_exc()
        print(f"[/api/chat ERROR]\n{tb}")
        raise HTTPException(status_code=500, detail=str(e))

# ── Provider Routes ────────────────────────────────────────────────────────────
@app.post("/api/providers/register")
def register_provider(provider: schemas.ProviderCreate):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    ws = sheet.worksheet("Providers")
    provider_id = str(uuid.uuid4())
    now = datetime.datetime.utcnow().isoformat()
    ws.append_row([
        provider_id, provider.name, provider.age, provider.email, provider.phone,
        provider.city, provider.area, provider.category, provider.experience,
        provider.skills, provider.hourly_rate, provider.availability,
        5.0, provider.latitude or "", provider.longitude or "",
        "ONLINE", provider.bio or "", provider.profile_image or "", hash_password(provider.password), now
    ])
    return {"id": provider_id, "status": "registered"}

@app.get("/api/providers")
def get_providers():
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    ws = sheet.worksheet("Providers")
    return ws.get_all_records()

@app.get("/api/providers/{provider_id}")
def get_provider(provider_id: str):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    ws = sheet.worksheet("Providers")
    records = ws.get_all_records()
    provider = next((r for r in records if r.get("providerId") == provider_id or r.get("ID") == provider_id), None)
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    return provider

# ── Booking Routes ─────────────────────────────────────────────────────────────
@app.post("/api/bookings/create")
def create_booking(booking: schemas.BookingCreate):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    booking_id = str(uuid.uuid4())
    now = datetime.datetime.utcnow().isoformat()
    ws = sheet.worksheet("Bookings")
    ws.append_row([
        booking_id, booking.user_id, booking.provider_id, booking.service_type,
        booking.location, booking.scheduled_time, "CONFIRMED", "Manual", "", now
    ])
    return {"booking_id": booking_id, "status": "CONFIRMED", "created_at": now}

@app.get("/api/bookings/history")
def get_booking_history(current_user=Depends(get_current_user)):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    ws = sheet.worksheet("Bookings")
    records = ws.get_all_records()
    user_id = (current_user or {}).get("userId")
    if user_id and user_id != "anonymous":
        records = [r for r in records if r.get("userId") == user_id]
    return records

# ── Workflow & Logs Routes ────────────────────────────────────────────────────
@app.get("/api/workflow/{booking_id}")
def get_workflow(booking_id: str):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    ws = sheet.worksheet("Bookings")
    records = ws.get_all_records()
    booking = next((r for r in records if r.get("bookingId") == booking_id), None)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking

@app.get("/api/logs/{booking_id}")
def get_logs(booking_id: str):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
    ws = sheet.worksheet("Agent Logs")
    records = ws.get_all_records()
    logs = [r for r in records if r.get("bookingId") == booking_id]
    return logs
