import gspread
from google.oauth2.service_account import Credentials
import traceback
from core.config import settings

def get_google_sheet():
    """
    Connects to the Google Spreadsheet and returns the client and spreadsheet objects.
    """
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive"
    ]

    try:
        credentials = Credentials.from_service_account_file(
            settings.GOOGLE_CREDENTIALS_FILE,
            scopes=scopes
        )
        client = gspread.authorize(credentials)
        
        # Open the spreadsheet by URL
        sheet = client.open_by_url(settings.GOOGLE_SHEET_URL)
        return sheet
    except Exception as e:
        print(f"Error connecting to Google Sheets: {e}")
        traceback.print_exc()
        return None

def init_sheets(sheet):
    """
    Ensures all necessary worksheets exist with proper headers.
    """
    if not sheet:
        return
        
    worksheets = [ws.title for ws in sheet.worksheets()]
    
    # Providers Sheet
    if "Providers" not in worksheets:
        ws = sheet.add_worksheet(title="Providers", rows=1000, cols=20)
        ws.append_row(["ID", "Name", "Age", "Email", "Phone", "City", "Area", "Category", "Experience", "Skills", "Hourly Rate", "Availability", "Rating", "Status"])
        
    # Bookings Sheet
    if "Bookings" not in worksheets:
        ws = sheet.add_worksheet(title="Bookings", rows=1000, cols=20)
        ws.append_row(["ID", "User ID", "Provider ID", "Service Type", "Location", "Scheduled At", "Status", "Distance", "Reasoning", "Created At"])
        
    # Agent Logs Sheet
    if "Agent Logs" not in worksheets:
        ws = sheet.add_worksheet(title="Agent Logs", rows=1000, cols=20)
        ws.append_row(["ID", "Session ID", "Agent Name", "Task", "Reasoning", "Tools Used", "Output", "Created At"])
