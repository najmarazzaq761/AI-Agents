import gspread
from google.oauth2.service_account import Credentials
import traceback
from core.config import settings

class MockWorksheet:
    def __init__(self, title):
        self.title = title
        self.records = []
    
    def append_row(self, row):
        # Convert row list to a dict using some default headers or just store it
        self.records.append(row)
        
    def get_all_records(self):
        # Very simple mock: assume row 0 is headers if we stored lists, but we need to return dicts.
        # Since we use this mock mainly when no data exists, we'll return an empty list or mock data.
        if self.title == "Providers" and len(self.records) == 0:
            return [{
                "providerId": "p1", "fullName": "Ali Hassan", "category": "Plumber",
                "city": "Lahore", "hourlyRate": 1000, "rating": 4.8, "onlineStatus": "ONLINE"
            }, {
                "providerId": "p2", "fullName": "Sara Khan", "category": "Electrician",
                "city": "Karachi", "hourlyRate": 1200, "rating": 4.9, "onlineStatus": "ONLINE"
            }]
        # For other sheets, return dummy empty if no records
        return [ { f"col_{i}": v for i, v in enumerate(r) } for r in self.records ]

class MockSheet:
    def __init__(self):
        self.sheets = {
            "Users": MockWorksheet("Users"),
            "Providers": MockWorksheet("Providers"),
            "Bookings": MockWorksheet("Bookings"),
            "Agent Logs": MockWorksheet("Agent Logs"),
            "Notifications": MockWorksheet("Notifications")
        }
    
    def worksheets(self):
        return list(self.sheets.values())
        
    def add_worksheet(self, title, rows, cols):
        ws = MockWorksheet(title)
        self.sheets[title] = ws
        return ws
        
    def worksheet(self, title):
        return self.sheets.get(title)

# Global singleton for mock persistence during runtime
_MOCK_SHEET_INSTANCE = MockSheet()

def get_google_sheet():
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive"
    ]
    try:
        credentials = Credentials.from_service_account_file(
            settings.GOOGLE_CREDENTIALS_FILE, scopes=scopes
        )
        client = gspread.authorize(credentials)
        sheet = client.open_by_url(settings.GOOGLE_SHEET_URL)
        return sheet
    except Exception as e:
        print(f"⚠️ Google Sheets Auth Failed: {e}")
        print("🚀 Automatically falling back to IN-MEMORY MOCK DATABASE for Hackathon Demo Mode!")
        return _MOCK_SHEET_INSTANCE

def init_sheets(sheet):
    if not sheet:
        return
    worksheets = [ws.title for ws in sheet.worksheets()]

    # Sheet 1 — USERS
    if "Users" not in worksheets:
        ws = sheet.add_worksheet(title="Users", rows=1000, cols=20)
        ws.append_row(["userId", "fullName", "email", "phone", "passwordHash", "createdAt"])

    # Sheet 2 — PROVIDERS
    if "Providers" not in worksheets:
        ws = sheet.add_worksheet(title="Providers", rows=1000, cols=25)
        ws.append_row([
            "providerId", "fullName", "age", "email", "phone", "city", "area",
            "category", "experienceYears", "skills", "hourlyRate", "availability",
            "rating", "latitude", "longitude", "onlineStatus", "bio", "profileImage", "passwordHash", "createdAt"
        ])

    # Sheet 3 — BOOKINGS
    if "Bookings" not in worksheets:
        ws = sheet.add_worksheet(title="Bookings", rows=1000, cols=20)
        ws.append_row([
            "bookingId", "userId", "providerId", "serviceType", "location",
            "scheduledTime", "bookingStatus", "assignedByAgent", "reasoning", "createdAt"
        ])

    # Sheet 4 — AGENT_LOGS
    if "Agent Logs" not in worksheets:
        ws = sheet.add_worksheet(title="Agent Logs", rows=1000, cols=20)
        ws.append_row(["logId", "bookingId", "agentName", "task", "reasoning", "toolUsed", "output", "timestamp"])

    # Sheet 5 — NOTIFICATIONS
    if "Notifications" not in worksheets:
        ws = sheet.add_worksheet(title="Notifications", rows=1000, cols=20)
        ws.append_row(["notificationId", "userId", "message", "status", "timestamp"])
