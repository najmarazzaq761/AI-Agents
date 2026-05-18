from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import get_google_sheet, init_sheets
import schemas
from agents import AntigravityOrchestrator
import uuid
import datetime
import traceback

app = FastAPI(title="Agentic Service Booking AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    sheet = get_google_sheet()
    if sheet:
        init_sheets(sheet)
        print("Google Sheets DB initialized successfully.")
    else:
        print("WARNING: Could not connect to Google Sheets DB.")

@app.get("/")
def read_root():
    return {"message": "Antigravity Agentic Service Backend is running with Google Sheets Database."}

@app.post("/api/chat", response_model=schemas.WorkflowResponse)
def handle_chat(request: schemas.UserRequest):
    session_id = str(uuid.uuid4())
    sheet = get_google_sheet()
    orchestrator = AntigravityOrchestrator(sheet, session_id)
    try:
        response = orchestrator.process_request(request.message)
        return response
    except Exception as e:
        tb = traceback.format_exc()
        print(f"[/api/chat ERROR]\n{tb}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/providers")
def register_provider(provider: schemas.ProviderCreate):
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
        
    ws = sheet.worksheet("Providers")
    provider_id = str(uuid.uuid4())
    row = [
        provider_id,
        provider.name,
        provider.age,
        provider.email,
        provider.phone,
        provider.city,
        provider.area,
        provider.category,
        provider.experience,
        provider.skills,
        provider.hourly_rate,
        provider.availability,
        5.0, # default rating
        "ONLINE"
    ]
    ws.append_row(row)
    return {"id": provider_id, "status": "registered"}

@app.get("/api/providers")
def get_providers():
    sheet = get_google_sheet()
    if not sheet:
        raise HTTPException(status_code=500, detail="Database error")
        
    ws = sheet.worksheet("Providers")
    records = ws.get_all_records()
    return records
 
