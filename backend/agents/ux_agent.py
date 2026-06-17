import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class Persona(BaseModel):
    name: str
    role: str
    demographics: str
    goals: List[str]
    pain_points: List[str]
    says: str
    thinks: str
    does: str
    feels: str

class JourneyStep(BaseModel):
    stage: str
    action: str
    thoughts: str
    emotions: str
    opportunities: str

class UXOutput(BaseModel):
    personas: List[Persona]
    journey_map: List[JourneyStep]
    user_flow: str
    wireframe_guidelines: str

def get_mock_ux(idea: str, industry: str) -> Dict[str, Any]:
    return {
        "personas": [
            {
                "name": "Sarah Jenkins",
                "role": f"Head of Operations in {industry}",
                "demographics": "Age 34, resides in urban hubs, tech-savvy, values efficiency.",
                "goals": [
                    "Reduce daily task execution times.",
                    "Enable seamless communication across remote team divisions.",
                    "Track progress dashboard metrics in one centralized tool."
                ],
                "pain_points": [
                    "Fragmented legacy tools that do not communicate with each other.",
                    "Too much manual data entry causing user errors.",
                    "High onboarding overhead for new hires."
                ],
                "says": "I just want a tool that does what it says without requiring an engineering degree to set up.",
                "thinks": "If we don't automate this soon, our competitors will outpace our turn-around times.",
                "does": "Coordinates tasks manually via spreadsheets and sends daily slack updates.",
                "feels": "Overwhelmed by micro-managing administrative overhead."
            },
            {
                "name": "David Chen",
                "role": f"Freelance Consultant / Developer in {industry}",
                "demographics": "Age 28, remote worker, values flexibility and API-first tools.",
                "goals": [
                    "Deliver high-quality work to clients quickly.",
                    "Automate reporting pipelines.",
                    "Integrate tools directly into local Git workflows."
                ],
                "pain_points": [
                    "Clunky UIs that make bulk editing painful.",
                    "Lack of keyboard-shortcuts or CLI tools.",
                    "Poor export options for sharing reports with non-technical clients."
                ],
                "says": "A clean CLI and clean API endpoints save me 10 hours a week.",
                "thinks": "I wish this platform had keyboard navigation and a command menu.",
                "does": "Writes custom python scripts to sync data across APIs.",
                "feels": "Frustrated by unnecessary clicks and slow loading screens."
            }
        ],
        "journey_map": [
            {
                "stage": "1. Discovery",
                "action": "Searches online for workflows to solve problem, finds product landing page, reviews core features.",
                "thoughts": "Will this actually solve my issues, or is it just another hype-based tool?",
                "emotions": "skeptical, hopeful",
                "opportunities": "Showcase clean, real screenshots and a interactive generator widget directly on the landing page."
            },
            {
                "stage": "2. Onboarding",
                "action": "Signs up using Google OAuth, fills in startup preferences, and runs first automatic workspace creation.",
                "thoughts": "Wow, this was exceptionally fast. Let's see the dashboard output.",
                "emotions": "delighted, curious",
                "opportunities": "Implement high-quality progress skeletons and welcome micro-animations."
            },
            {
                "stage": "3. Daily Engagement",
                "action": "Invites teammates, writes comments on roadmap components, and refines the database schema.",
                "thoughts": "The real-time collaboration saves us a lot of sync meetings.",
                "emotions": "productive, satisfied",
                "opportunities": "Offer keyboard shortcuts and slash commands for rapid inline modifications."
            },
            {
                "stage": "4. Retention",
                "action": "Exports pitch deck and PRD to PDF for presentation to stakeholders, sets up weekly summary notifications.",
                "thoughts": "This is now the single source of truth for our startup blueprint.",
                "emotions": "empowered, loyal",
                "opportunities": "Create automated version history and shareable public links."
            }
        ],
        "user_flow": "1. User lands on landing page -> 2. Tries interactive generator widget -> 3. Signs up / Logs in -> 4. Arrives at dashboard -> 5. Clicks 'Create Startup Blueprint' -> 6. Inputs startup parameters -> 7. Views interactive multi-tab workspace -> 8. Chats with AI Co-founder or invites collaborators.",
        "wireframe_guidelines": "Minimalistic dashboard with a sticky left sidebar for core navigation. Main panel uses a tabbed layout to separate PM/UX/Business modules. Dark glassmorphism card surfaces with subtle borders, dynamic hover effects, and linear neon indicators for progress."
    }

def generate_ux_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_ux(idea, industry)
    
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Senior UX Designer Agent.
        Generate user personas, a customer journey map, user flows, and wireframe guidelines for:
        Startup Idea: {idea}
        Industry: {industry}
        Country: {country}
        
        Provide highly professional, realistic content. Output in JSON matching the UXOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=UXOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in UX Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_ux(idea, industry)
