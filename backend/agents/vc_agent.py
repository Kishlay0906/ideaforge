import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class PitchSlide(BaseModel):
    slide_number: int
    title: str
    content: str
    bullet_points: List[str]

class InvestorQA(BaseModel):
    question: str
    answer: str

class VCOutput(BaseModel):
    pitch_deck: List[PitchSlide]
    investor_questions: List[InvestorQA]
    fundraising_strategy: str
    valuation_estimate: str

def get_mock_vc(idea: str, industry: str, budget: str) -> Dict[str, Any]:
    try:
        clean_budget = int(''.join(filter(str.isdigit, budget)))
        if clean_budget < 10000:
            clean_budget = 50000
    except Exception:
        clean_budget = 100000

    valuation = f"${int(clean_budget * 0.05):,} - ${int(clean_budget * 0.07):,}"
    target_raise = f"${int(clean_budget * 0.01):,}"

    return {
        "pitch_deck": [
            {
                "slide_number": 1,
                "title": "Title Slide",
                "content": f"IdeaForge AI for {industry}: Scaling workflow automation to new heights.",
                "bullet_points": ["Presented by Team IdeaForge", "Solving critical operational bottlenecks"]
            },
            {
                "slide_number": 2,
                "title": "The Problem",
                "content": f"Teams operating in {industry} waste significant time and capital handling operations manually.",
                "bullet_points": ["Operational efficiency is hindered by manual steps.", "Data transfer is error-prone.", "Onboarding takes weeks due to complex tools."]
            },
            {
                "slide_number": 3,
                "title": "The Solution",
                "content": "A high-end, multi-agent AI system that automates tasks and compiles structured databases automatically.",
                "bullet_points": ["Runs 7 cognitive agents in parallel.", "Includes interactive chats to modify structures.", "Exports instantly to PDF, Markdown, and APIs."]
            },
            {
                "slide_number": 4,
                "title": "Market Size (TAM/SAM/SOM)",
                "content": f"Highly scalable B2B opportunity in {industry}.",
                "bullet_points": ["TAM: $12.4B Global potential", "SAM: $2.8B Regional sector", "SOM: $180M Initial 3-year target"]
            },
            {
                "slide_number": 5,
                "title": "Business Model",
                "content": "Flexible monthly B2B SaaS subscriptions paired with usage-based API triggers.",
                "bullet_points": ["Starter: $49/mo (Self-serve)", "Growth: $149/mo (Custom automations)", "Enterprise: Custom contracts (SLA-backed)"]
            }
        ],
        "investor_questions": [
            {
                "question": "What is the primary defensibility or unfair advantage of your technology?",
                "answer": "Our proprietary cognitive multi-agent orchestration engine. It pipes contextual database constraints across separate agents, reducing LLM hallucination and generating enterprise-grade structured database schemas that work immediately."
            },
            {
                "question": f"How do you plan to acquire your first 100 paying customers in the {industry} sector?",
                "answer": "Through targeted developer advocacy, writing high-ranking SEO content guides for common workflows, and running outbound pipelines directed at Operations Managers on LinkedIn."
            }
        ],
        "fundraising_strategy": f"We are raising a pre-seed round of {target_raise} to expand our engineering team and speed up core features. We aim to hit $50k MRR in the next 12 months, setting up a strong Series Seed round.",
        "valuation_estimate": f"Based on comparative SaaS valuation multiples (8x - 12x forward run-rate) and market sizing in {industry}, we estimate our pre-money valuation at {valuation}."
    }

def generate_vc_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_vc(idea, industry, budget)
    
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Venture Capitalist Agent.
        Generate a Pitch Deck (5 slide outlines), Investor Q&As, Fundraising Strategy, and Valuation Estimate for:
        Startup Idea: {idea}
        Industry: {industry}
        Budget: {budget}
        
        Provide highly professional, realistic content. Output in JSON matching the VCOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=VCOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in VC Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_vc(idea, industry, budget)
