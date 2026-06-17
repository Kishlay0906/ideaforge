import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class Competitor(BaseModel):
    name: str
    strengths: str
    weaknesses: str
    pricing: str

class MarketOutput(BaseModel):
    competitors: List[Competitor]
    swot: Dict[str, List[str]]
    pestel: Dict[str, str]
    tam: str
    sam: str
    som: str

def get_mock_market(idea: str, industry: str, country: str) -> Dict[str, Any]:
    return {
        "competitors": [
            {
                "name": f"{industry} LegacyCorp",
                "strengths": "Established brand name, massive client base, extensive sales force.",
                "weaknesses": "Slow release cycle, high pricing, outdated clunky UI, lacks modern AI automation.",
                "pricing": "Starting at $1,200/month (annual contracts only)"
            },
            {
                "name": "QuickAutomate Ltd",
                "strengths": "Fast loading times, cheap pricing, modern branding, simple setup.",
                "weaknesses": "Lacks complex security features, limited customization options, poor enterprise collaboration tools.",
                "pricing": "$29/month self-serve"
            }
        ],
        "swot": {
            "Strengths": [
                "Advanced multi-agent AI execution layers.",
                "Fast, responsive dark mode glassmorphism UI.",
                "Flexible database ORM architecture supporting rapid scaling.",
                "Granular user permissions and version control logs."
            ],
            "Weaknesses": [
                "New player without long-term brand equity.",
                "Requires high server computing costs for continuous AI inference.",
                "Small initial customer support team size."
            ],
            "Opportunities": [
                "Underserved mid-market segments looking to cut costs.",
                "Integration partnerships with Slack, Notion, and Jira.",
                f"Expanding geographic presence in {country} and emerging digital markets."
            ],
            "Threats": [
                "Competitors launching similar copycat AI features.",
                "Potential security breaches exposing confidential startup models.",
                "Changes in data compliance standards (e.g. GDPR, HIPAA updates)."
            ]
        },
        "pestel": {
            "Political": f"Evolving data protection policies and digital workspace guidelines in {country}.",
            "Economic": "Inflationary budget cuts driving businesses to find automated AI-based cost reductions.",
            "Social": "Remote-first work trends increasing the need for asynchronous online collaboration software.",
            "Technological": "Rapid advancements in Large Language Models (LLMs) and natural language interfaces.",
            "Environmental": "Increased awareness of carbon footprints associated with massive server data centers.",
            "Legal": "Varying compliance requirements for SaaS data encryption, intellectual property ownership of generated outputs."
        },
        "tam": "$12.4 Billion (Global Market size)",
        "sam": "$2.8 Billion (Addressable market in target region)",
        "som": "$180 Million (Target market share in first 3 years)"
    }

def generate_market_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_market(idea, industry, country)
    
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Senior Market Research Analyst Agent.
        Generate Competitor Analysis, SWOT Analysis, PESTEL Analysis, and Market Sizing (TAM, SAM, SOM) for:
        Startup Idea: {idea}
        Industry: {industry}
        Country: {country}
        
        Provide highly professional, realistic content. Output in JSON matching the MarketOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=MarketOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in Market Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_market(idea, industry, country)
