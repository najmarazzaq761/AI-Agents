<div align="center">
  <img src="https://img.icons8.com/color/120/000000/artificial-intelligence.png" alt="Antigravity AI Logo" width="120" />
  <h1>🚀 Agentic Service Booking AI</h1>
  <p><em>Powered by the <strong>Antigravity Orchestration Engine</strong></em></p>
  
  <p>
    <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/FastAPI-0.100-009688?style=for-the-badge&logo=fastapi" alt="FastAPI" />
    <img src="https://img.shields.io/badge/Groq-Llama%203.3-FF4500?style=for-the-badge" alt="Groq" />
    <img src="https://img.shields.io/badge/Database-Google%20Sheets-34A853?style=for-the-badge&logo=googlesheets" alt="Google Sheets" />
  </p>
  
  <p><strong>"AI Agents That Book Real-World Services Autonomously"</strong></p>
</div>

<br/>

## 🌟 Overview

**Agentic Service Booking AI** is not just a chatbot or a standard booking app. It is a **true multi-agent autonomous operating system** designed for the informal economy. 

Users simply type or speak natural language requests (e.g., *"mujhe kal DHA mein plumber chahiye"*), and a swarm of AI agents autonomously handle the entire lifecycle: extracting intent, discovering providers, ranking them, making a decision, booking the slot, and setting up notifications.

This platform bridges the gap between complex natural language intent and real-world gig-economy execution.

---

## 🧠 Core Architecture: The Antigravity Engine

The backbone of this platform is the custom **Antigravity Orchestration Engine**. It replaces traditional CRUD logic with autonomous AI reasoning chains. 

Instead of a single LLM trying to do everything, the orchestrator delegates tasks to **6 specialized, highly scoped AI Agents** running on **Groq (Llama-3.3-70b)** for ultra-fast, sub-second execution.

### The 6-Agent Swarm

1. **🕵️‍♂️ Intent Understanding Agent**: Parses multilingual input (English, Urdu, Roman Urdu). Extracts `service_type`, `location`, `time`, and calculates `urgency`.
2. **🔍 Provider Discovery Agent**: Queries the Google Sheets database to pull all active, relevant providers within the geographical vicinity.
3. **📊 Ranking Agent**: Uses a scoring algorithm (40% rating, 30% distance, 30% hourly rate) to rank available providers.
4. **⚙️ Decision Agent**: Finalizes the best provider selection and logs a detailed explanation of *why* this provider was chosen over others.
5. **📅 Booking Agent**: Autonomously creates a confirmed booking ID and writes the transaction directly into the database.
6. **🔔 Follow-Up Agent**: Schedules real-time notifications and future reminders for the user and provider.

---

## 📱 Premium Mobile-First UX

The frontend is built using **Next.js 15** and **Tailwind CSS**, designed specifically for mobile devices to mimic top-tier startup apps like Uber and Airbnb.

*   **Zero "Plain Text"**: Instead of generic chat bubbles, the AI outputs live **Execution Terminal Panels** so users can visually watch the agents reason in real-time.
*   **Rich Booking Cards**: The final output is a high-fidelity data card showing the AI Confidence Score, Execution Time, and assigned provider.
*   **Bottom Tab Navigation**: Top navbars are completely removed for authenticated users, enforcing a strictly native mobile paradigm.
*   **Glassmorphism & Micro-animations**: Built with Framer Motion for buttery-smooth transitions and glowing neon aesthetics.

---

## 💾 Database Strategy: Google Sheets

For maximum transparency, rapid iteration, and hackathon agility, **Google Sheets** is used as the primary database. 
If Google Cloud credentials are not provided, the backend seamlessly falls back to a custom **In-Memory Mock Database**, guaranteeing the demo never crashes and runs flawlessly out of the box.

### Sheets Structure
*   `Users`: Authentication and profiles.
*   `Providers`: Name, category, location, rating, and online status.
*   `Bookings`: The final output of the Booking Agent.
*   `Agent Logs`: A transparent audit trail of every reasoning step taken by the Antigravity Orchestrator.

---

## 🔄 End-to-End Workflow Demonstration

To test the true power of the platform:

1. **Login/Signup**: Create a user account via the sleek glassmorphism portal.
2. **Access Dashboard**: You are greeted by the Antigravity AI terminal.
3. **Send a Prompt**: Type *"I need an AC technician tomorrow morning in Gulberg."*
4. **Watch the Swarm**: The UI drops down an execution panel. You will see:
    *   *Intent Agent* lights up: "> Extracted AC repair, Urgency: Medium."
    *   *Discovery Agent* lights up: "> Found 4 providers in Gulberg."
    *   *Decision Agent* lights up: "> Selected Ali AC Services (4.9 Stars)."
5. **Confirmation**: A Confirmed Data Card appears showing a 98% AI Confidence Score and an assigned Service ID.

---

## 🛠️ Tech Stack Details

### Frontend
*   **Next.js 15 (App Router)**: Fast, server-side rendered React.
*   **Zustand**: Lightweight, fast global state management.
*   **Tailwind CSS & Framer Motion**: Utility-first styling and cinematic animations.
*   **Axios**: For bridging the frontend to the FastAPI backend.

### Backend
*   **FastAPI**: Blazing fast Python web framework.
*   **Groq API (Llama-3)**: Provides the ultra-low latency inference required for multi-agent chains.
*   **Gspread**: Google Sheets API wrapper for real-time DB writes.
*   **Uvicorn**: ASGI web server.

---

## 🚀 Running Locally

You can run this full-stack application with a single command using Docker, or run the servers individually.

### Option 1: Docker Compose (Recommended)
```bash
docker-compose up --build
```
*Frontend will run on `localhost:3000` and Backend on `localhost:8000`.*

### Option 2: Manual Start

**Backend (FastAPI)**
```bash
cd backend
python -m venv aivenv
source aivenv/bin/activate  # On Windows: aivenv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend (Next.js)**
```bash
cd frontend
npm install
npm run dev
```

*(Note: Ensure you have your `.env` configured with `GROQ_API_KEY`. If `credentials.json` is missing, the backend will auto-fallback to Demo Mode!)*

---
<div align="center">
  <i>Built for the Future of Automation. Built with Antigravity.</i>
</div>
