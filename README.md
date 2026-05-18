# Agentic Service Booking AI

A full-stack, AI-powered service booking platform built with Antigravity Agentic Orchestration, Groq, FastAPI, Next.js 15, and PostgreSQL.

## Architecture

![Architecture Diagram](https://via.placeholder.com/800x400?text=Antigravity+Architecture+Diagram)

### Flow
User Request -> Intent Agent -> Discovery Agent -> Ranking Agent -> Decision Agent -> Booking Agent -> Follow-Up Agent

### Tech Stack
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: FastAPI (Python)
- **AI**: Groq API (Llama 3 70B), Antigravity Agent Framework
- **Database**: Google Sheets (via gspread)

## Folder Structure

```
├── backend/
│   ├── main.py                # FastAPI entry point
│   ├── database.py            # Google Sheets connection
│   ├── schemas.py             # Pydantic schemas
│   ├── agents.py              # Antigravity Orchestration Workflow
│   ├── seed.py                # Seed mock data
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.ts
│   ├── app/
│   │   ├── page.tsx           # Chatbot and workflow UI
│   │   ├── globals.css        # Tailwind directives
│   └── components/
│       ├── ChatInterface.tsx
│       └── AgentPanel.tsx
```

## Setup Guide

### 1. Database Setup (Google Sheets)
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project.
3. Enable the **Google Sheets API** and **Google Drive API**.
4. Navigate to **Credentials**, create a new **Service Account**, and download the JSON key file.
5. Rename the downloaded file to `credentials.json` and place it in the `backend/` directory.
6. Create a new Google Spreadsheet and copy its URL.
7. Click **Share** on the Google Spreadsheet and share it as "Editor" with the `client_email` found inside your `credentials.json`.

### 2. Backend Setup
1. Open terminal and navigate to the `backend` directory.
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Set your `.env` variables (create a `.env` file in `backend/`):
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   GOOGLE_SHEET_URL=your_google_spreadsheet_url_here
   GOOGLE_CREDENTIALS_FILE=credentials.json
   ```
4. Seed the database with mock providers (this will also create the sheets):
   ```bash
   python seed.py
   ```
5. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

### 2. Frontend Setup
1. Open terminal and navigate to the `frontend` directory.
2. Install Node.js if you haven't already.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000 in your browser.

## Antigravity Orchestration

The system uses a 6-agent Antigravity workflow:
1. **Intent Understanding**: Extracts multilingual intent (Urdu/Roman Urdu/English).
2. **Provider Discovery**: Queries DB for matching criteria.
3. **Ranking Agent**: Scores providers based on distance, rating, etc.
4. **Decision Agent**: Selects the absolute best provider.
5. **Booking Agent**: Simulates the slot booking.
6. **Follow-Up Agent**: Schedules simulated reminders.

*Enjoy the next-generation service marketplace!*
