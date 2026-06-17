import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class UserStory(BaseModel):
    id: str
    story: str
    acceptance_criteria: List[str]
    priority: str

class PMOutput(BaseModel):
    executive_summary: str
    vision: str
    mission: str
    prd: str
    user_stories: List[UserStory]
    roadmap: List[Dict[str, Any]]
    kpis: List[str]
    north_star_metric: str

def get_mock_pm(idea: str, industry: str, timeline: str) -> Dict[str, Any]:
    # Formulate rich, specific templates based on industry
    ind = industry.lower()
    if "fintech" in ind:
        summary = f"IdeaForge Fintech Suite: A secure, compliant platform designed to address the challenges in {idea}. It streamlines transaction processing and automated bookkeeping."
        vision = "To democratize access to institutional-grade financial tools for everyday businesses."
        mission = "To provide transparent, instant, and secure payment and accounting infrastructure worldwide."
    elif "ai" in ind or "artificial" in ind:
        summary = f"IdeaForge AI Platform: Harnessing advanced machine learning and LLMs to solve {idea}. It integrates cognitive workflows to reduce operational friction by up to 60%."
        vision = "To become the cognitive engine powering automated decision-making across global enterprises."
        mission = "To build reliable, ethical, and high-impact AI agents that work seamlessly alongside human teams."
    else:
        summary = f"IdeaForge Enterprise: An innovative system built to solve {idea}, targeting critical friction points and enhancing overall efficiency."
        vision = "To transform operations and introduce seamless connectivity across the industry."
        mission = "To empower teams with intuitive tools that eliminate repetitive work and maximize productive output."

    return {
        "executive_summary": summary,
        "vision": vision,
        "mission": mission,
        "prd": f"""# Product Requirement Document (PRD)

## 1. Objectives & Scope
The objective of this project is to build an MVP addressing: "{idea}". The scope includes user registration, dashboard metrics, core operational workflow, and basic reporting.

## 2. Core Functional Requirements
- **FR-1**: User onboarding with verification.
- **FR-2**: Real-time activity dashboard.
- **FR-3**: Core transaction engine / workflow automation.
- **FR-4**: Collaborative workspace and sharing options.

## 3. Non-Functional Requirements
- **NFR-1 (Security)**: All data encrypted at rest and in transit.
- **NFR-2 (Performance)**: Page load under 1.5 seconds.
- **NFR-3 (Availability)**: 99.9% uptime SLA.
""",
        "user_stories": [
            {
                "id": "US-101",
                "story": f"As a new user in the {industry} sector, I want to sign up and configure my workspace settings so that I can begin processing tasks.",
                "acceptance_criteria": [
                    "User can sign up using email or OAuth (Google/Github).",
                    "A default workspace is created automatically on signup.",
                    "User is redirected to the workspace dashboard."
                ],
                "priority": "Must Have"
            },
            {
                "id": "US-102",
                "story": f"As a team member, I want to invite collaborators to my workspace so we can manage the workflow together.",
                "acceptance_criteria": [
                    "User can enter an email to send an invite link.",
                    "Invited users receive an invitation email.",
                    "Permissions can be set to 'Viewer' or 'Editor'."
                ],
                "priority": "Should Have"
            }
        ],
        "roadmap": [
            {"phase": "Phase 1: Foundation (M1-M2)", "milestone": "MVP launch, core authentication, dashboard workspace, and basic database setup.", "status": "In Progress"},
            {"phase": "Phase 2: Acceleration (M3-M4)", "milestone": "Integrate advanced AI agent tools, collaborative commenting, and PDF report downloads.", "status": "Planned"},
            {"phase": "Phase 3: Scale (M5-M6)", "milestone": "Launch enterprise security controls, custom audit trails, and multi-tenant billing models.", "status": "Planned"}
        ],
        "kpis": [
            "Monthly Active Users (MAU) Growth: Target 20% MoM",
            "User Retention (Day 30): Target > 35%",
            "Average Session Duration: Target > 12 minutes",
            "Customer Acquisition Cost (CAC) Payback: < 8 months"
        ],
        "north_star_metric": "Daily Active Workspaces Completing at least 1 core workflow action."
    }

def generate_pm_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_pm(idea, industry, timeline)
    
    # Real OpenAI code structure using function calling / structured output
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Staff Product Manager Agent.
        Generate a PRD, Vision, Mission, User Stories (with acceptance criteria), Roadmap, KPIs, and North Star Metric for:
        Startup Idea: {idea}
        Industry: {industry}
        Country: {country}
        Budget: {budget}
        Timeline: {timeline}
        Business Model: {business_model}
        Language: {language}
        
        Provide highly professional, realistic content. Output in JSON matching the PMOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=PMOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in PM Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_pm(idea, industry, timeline)
