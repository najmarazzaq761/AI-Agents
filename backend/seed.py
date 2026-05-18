import random
import uuid
from database import get_google_sheet, init_sheets

def seed_providers():
    sheet = get_google_sheet()
    if not sheet:
        print("Could not connect to Google Sheets.")
        return
        
    init_sheets(sheet)
    
    ws = sheet.worksheet("Providers")
    # clear existing data
    ws.clear()
    ws.append_row(["ID", "Name", "Age", "Email", "Phone", "City", "Area", "Category", "Experience", "Skills", "Hourly Rate", "Availability", "Rating", "Status"])
    
    categories = ["Plumber", "Electrician", "AC Technician", "Cleaner", "Painter", "Tutor", "Physiotherapist"]
    cities = ["Karachi", "Lahore", "Islamabad", "Rawalpindi"]
    areas = ["DHA Phase 5", "G-13", "Clifton", "Bahria Town", "Johar Town"]
    
    print("Seeding mock providers to Google Sheets...")
    rows = []
    for i in range(10): # Let's just seed 10 to avoid rate limits
        provider_id = str(uuid.uuid4())
        row = [
            provider_id,
            f"Provider {i}",
            random.randint(22, 55),
            f"provider{i}@example.com",
            f"+92300{random.randint(1000000, 9999999)}",
            random.choice(cities),
            random.choice(areas),
            random.choice(categories),
            random.randint(1, 15),
            "Expert, Certified",
            random.uniform(500, 2500),
            "Mon-Sat, 9AM-6PM",
            round(random.uniform(3.5, 5.0), 1),
            "ONLINE" if random.random() > 0.5 else "OFFLINE"
        ]
        rows.append(row)
    
    if rows:
        ws.append_rows(rows)
    print("Done seeding providers.")

if __name__ == "__main__":
    seed_providers()
