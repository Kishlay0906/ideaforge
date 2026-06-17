import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class SocialPost(BaseModel):
    platform: str
    content: str

class MarketingOutput(BaseModel):
    seo_strategy: Dict[str, str] = Field(default={}, description="SEO keywords, title tags, descriptions")
    social_campaigns: List[SocialPost]
    launch_checklist: List[str]
    growth_loops: List[str]
    referral_program: str

def get_mock_marketing(idea: str, industry: str) -> Dict[str, Any]:
    return {
        "seo_strategy": {
            "Focus_Keywords": f"automate {industry.lower()}, software for {industry.lower()}, scalable workflow solutions, custom {industry.lower()} tool",
            "Meta_Title": f"Transform Your {industry} Operations | Custom Automated Workflows",
            "Meta_Description": f"Say goodbye to manual bottlenecks. Automate your {industry.lower()} workflows, increase accuracy, and save up to 25 hours per week with our cloud platform."
        },
        "social_campaigns": [
            {
                "platform": "Twitter / X",
                "content": f"Manual tasks draining your team's energy? 😴 We're launching the ultimate solution to automate your operations in {industry}. Get early access and scale your workflows in seconds! 🚀 #Startup #Automation #{industry.replace(' ', '')}"
            },
            {
                "platform": "LinkedIn",
                "content": f"Operations teams in the {industry} sector spend over 40% of their day on repetitive data entries. We're on a mission to change that. Introducing our new automated platform built explicitly to handle your workflows. See how we helped early beta users save over 100 hours per month. Read the press release below. 👇 #Productivity #AI #B2B #FutureOfWork"
            }
        ],
        "launch_checklist": [
            "Submit to Product Hunt with custom design cards.",
            "Deploy a landing page targeting the primary SEO focus keywords.",
            "Post the launch announcement to Hacker News.",
            "Send an early-bird newsletter sequence to the first 500 waitlist users.",
            "Run a targeted LinkedIn outbound campaign targeting Operations Managers."
        ],
        "growth_loops": [
            "Viral Sharing Loop: When a project workspace is shared via a public link, viewers see a custom banner to generate their own startup blueprint.",
            "Integration Loop: Adding integrations (like Slack, Notion) posts automated summary logs, inviting the wider workspace team to sign up."
        ],
        "referral_program": "Give $10, Get $10: Existing users receive $10 worth of API tokens for every teammate who signs up and completes their first workflow execution. Invitee receives double tokens for their first month."
    }

def generate_marketing_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_marketing(idea, industry)
    
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Senior Marketing Specialist Agent.
        Generate SEO keywords/strategy, social media posts, launch checklist, growth loops, and a referral program design for:
        Startup Idea: {idea}
        Industry: {industry}
        
        Provide highly professional, realistic content. Output in JSON matching the MarketingOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=MarketingOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in Marketing Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_marketing(idea, industry)
