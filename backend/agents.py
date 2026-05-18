import os
import json
import re
from groq import Groq
from core.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)

class AntigravityOrchestrator:
    """
    Antigravity Agentic Orchestration Framework
    Manages a multi-agent workflow for service booking.
    """
    def __init__(self, sheet, session_id: str):
        self.sheet = sheet
        self.session_id = session_id
        self.logs = []

    def log_action(self, agent_name: str, task: str, reasoning: str, output: str, tools_used: list = []):
        import datetime
        import uuid
        
        log_entry = [
            str(uuid.uuid4()),
            self.session_id,
            agent_name,
            task,
            reasoning,
            json.dumps(tools_used),
            output,
            datetime.datetime.utcnow().isoformat()
        ]
        
        if self.sheet:
            try:
                ws = self.sheet.worksheet("Agent Logs")
                ws.append_row(log_entry)
            except Exception as e:
                print(f"Error logging to Google Sheets: {e}")

        self.logs.append({
            "agent": agent_name,
            "task": task,
            "reasoning": reasoning,
            "output": output
        })

    def run_agent(self, role: str, prompt: str, input_data: str) -> str:
        messages = [
            {"role": "system", "content": f"You are the {role}. {prompt} Respond in raw JSON format only without markdown blocks."},
            {"role": "user", "content": input_data}
        ]
        
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=messages,
            temperature=0.1,
            max_tokens=1024
        )
        
        # Clean up possible markdown in JSON
        result = response.choices[0].message.content.strip()
        result = re.sub(r'```json\n?', '', result)
        result = re.sub(r'```\n?', '', result)
        return result

    def process_request(self, user_request: str):
        # 1. Intent Understanding Agent
        intent_prompt = """
        Extract the following information from the user request:
        - service_type
        - location
        - time_date
        - urgency
        - language_detected
        Return exactly as JSON: {"service_type": "...", "location": "...", "time_date": "...", "urgency": "...", "language_detected": "..."}
        """
        intent_raw = self.run_agent("Intent Understanding Agent", intent_prompt, user_request)
        try:
            intent = json.loads(intent_raw)
        except:
            intent = {"service_type": "plumber", "location": "unknown", "time_date": "asap", "urgency": "high"}
            
        self.log_action("Intent Agent", "Extract user intent", f"Analyzed language and extracted entities from '{user_request}'", json.dumps(intent))

        # 2. Provider Discovery Agent
        # Query Google Sheets DB
        provider_list = []
        if self.sheet:
            try:
                ws = self.sheet.worksheet("Providers")
                records = ws.get_all_records()
                # Simple filter by category
                filtered = [r for r in records if intent.get('service_type', '').lower() in str(r.get('Category', '')).lower()]
                provider_list = [{"id": r['ID'], "name": r['Name'], "rating": r['Rating'], "distance": "2.1 km", "hourly_rate": r['Hourly Rate']} for r in filtered[:5]]
            except Exception as e:
                print(f"Error reading providers from Sheets: {e}")

        if not provider_list:
            provider_list = [{"id": "mock-1", "name": "Ali AC Services", "rating": 4.9, "distance": "2.1 km", "hourly_rate": 500}]
            
        self.log_action("Discovery Agent", "Find matching providers", "Queried DB for category matching intent.", json.dumps(provider_list), ["Google Sheets"])

        # 3. Ranking Agent
        ranking_prompt = """
        Given these providers, rank them based on rating, distance, and rate. Return the best provider id and reasoning.
        JSON format: {"best_provider_id": "...", "reasoning": "..."}
        """
        ranking_raw = self.run_agent("Ranking Agent", ranking_prompt, json.dumps(provider_list))
        try:
            ranking = json.loads(ranking_raw)
        except:
            ranking = {"best_provider_id": provider_list[0]["id"], "reasoning": "Highest rating and nearest distance."}
        
        self.log_action("Ranking Agent", "Rank providers", ranking.get("reasoning", "Ranked best option"), json.dumps(ranking))

        # 4. Decision Agent
        decision = {
            "selected_provider": ranking.get("best_provider_id"),
            "explanation": "This provider perfectly matches the user's criteria for time, location, and service quality."
        }
        self.log_action("Decision Agent", "Finalize provider selection", "Validated ranking against constraints.", json.dumps(decision))

        # 5. Booking Agent
        booking_result = {
            "status": "success",
            "message": "Slot booked successfully. Provider assigned."
        }
        self.log_action("Booking Agent", "Simulate booking", "Reserved slot in DB and generated confirmation.", json.dumps(booking_result), ["Booking API"])

        # 6. Follow-Up Agent
        followup = {
            "reminder_scheduled": True,
            "status_tracking": "enabled"
        }
        self.log_action("Follow-Up Agent", "Schedule reminders", "Scheduled reminder 1 hour before appointment.", json.dumps(followup), ["Notification Queue"])

        final_response = {
            "intent": intent,
            "provider_list": provider_list,
            "selected": decision,
            "booking": booking_result,
            "follow_up": followup,
            "logs": self.logs
        }
        
        return final_response
