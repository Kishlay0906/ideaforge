import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class PricingPlan(BaseModel):
    name: str
    price: str
    frequency: str
    features: List[str]

class BusinessOutput(BaseModel):
    lean_canvas: Dict[str, str]
    business_model_canvas: Dict[str, str]
    revenue_streams: List[str]
    pricing_strategy: List[PricingPlan]
    unit_economics: Dict[str, str]

def get_mock_business(idea: str, industry: str, budget: str, business_model: str) -> Dict[str, Any]:
    # Calculate mock financial metrics based on budget
    try:
        clean_budget = int(''.join(filter(str.isdigit, budget)))
        if clean_budget < 10000:
            clean_budget = 50000
    except Exception:
        clean_budget = 100000

    cac = f"${int(clean_budget * 0.001):,}"
    ltv = f"${int(clean_budget * 0.0035):,}"
    payback = "6.5 Months"

    return {
        "lean_canvas": {
            "Problem": f"Fragmented processes, lack of automation, and high manual operational costs when dealing with: {idea}.",
            "Solution": "A unified, automated, cloud-based platform that coordinates data streams, automates workflows, and uses AI agents to verify outputs.",
            "Key_Metrics": "Monthly Recurring Revenue (MRR), Day-30 User Retention, Average Customer LTV, Viral Loop Coefficient.",
            "Unique_Value_Proposition": f"The fastest, most secure, and compliance-ready way to execute workflows in {industry}.",
            "Unfair_Advantage": "Proprietary multi-agent cognitive architecture with self-healing workflow pipelines.",
            "Channels": "Developer advocacy, organic SEO search, outbound LinkedIn sequences, strategic integration partnerships.",
            "Customer_Segments": f"Mid-market enterprises, operations teams, and freelancers operating in {industry}.",
            "Cost_Structure": "AI API tokens, cloud infrastructure hosting, customer support payroll, and marketing acquisition.",
            "Revenue_Streams": "Tiered SaaS subscription models, custom API usage fees, and enterprise SLA setup commissions."
        },
        "business_model_canvas": {
            "Key_Partners": "Cloud infrastructure hosts, OpenAI API pipelines, specialized industry consulting firms.",
            "Key_Activities": "Product core engine maintenance, AI agent optimization, and customer service delivery.",
            "Key_Resources": "Proprietary machine learning workflows, a high-performance database cluster, and a remote-first engineering team.",
            "Value_Propositions": f"Empowering teams in {industry} to save up to 25 hours per week by automating manual pipelines.",
            "Customer_Relationships": "Self-serve automated onboarding with premium 24/7 Slack support for enterprise accounts.",
            "Channels": "Digital inbound channels, API documentation hubs, and developer communities.",
            "Customer_Segments": f"Corporate organizations needing secure workflow automations.",
            "Cost_Structure": "R&D engineering staff, infrastructure hosting, database storage, and digital marketing ad-spend.",
            "Revenue_Streams": "Monthly subscriptions, enterprise SLA license contracts, and professional setup packages."
        },
        "revenue_streams": [
            "B2B SaaS Subscriptions: Standard recurring revenue from startup and growth plans.",
            "Pay-as-you-go API usage: Fees based on volume of automated workflows executed.",
            "Enterprise Setup & Training: One-time consultancy commissions for custom integrations."
        ],
        "pricing_strategy": [
            {
                "name": "Starter Plan",
                "price": "$49",
                "frequency": "month",
                "features": ["Up to 3 active workspaces", "Basic workflow automation templates", "Community forum support", "Standard security suite"]
            },
            {
                "name": "Growth Plan",
                "price": "$149",
                "frequency": "month",
                "features": ["Unlimited active workspaces", "Advanced multi-agent custom configurations", "Priority Slack support (2hr SLA)", "Full API access with 10k monthly tokens"]
            },
            {
                "name": "Enterprise Plan",
                "price": "Custom",
                "frequency": "custom",
                "features": ["Custom deployment (Self-hosted or private cloud)", "SLA guaranteed uptime (99.99%)", "Dedicated Technical Account Manager", "Unlimited AI tokens and custom integrations"]
            }
        ],
        "unit_economics": {
            "Customer_Acquisition_Cost_CAC": cac,
            "Lifetime_Value_LTV": ltv,
            "LTV_to_CAC_Ratio": "3.5x",
            "CAC_Payback_Period": payback,
            "Gross_Margin": "82%",
            "Monthly_Burn_Rate": f"${int(clean_budget * 0.05):,}"
        }
    }

def generate_business_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_business(idea, industry, budget, business_model)
    
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Startup Founder and Business Agent.
        Generate a Lean Canvas, Business Model Canvas, Revenue Streams, Pricing Strategy, and Unit Economics for:
        Startup Idea: {idea}
        Industry: {industry}
        Budget: {budget}
        Business Model: {business_model}
        
        Provide highly professional, realistic content. Output in JSON matching the BusinessOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=BusinessOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in Business Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_business(idea, industry, budget, business_model)
