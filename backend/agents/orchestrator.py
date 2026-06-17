import time
from typing import Dict, Any

from agents.pm_agent import generate_pm_output
from agents.ux_agent import generate_ux_output
from agents.business_agent import generate_business_output
from agents.market_agent import generate_market_output
from agents.engineering_agent import generate_engineering_output
from agents.marketing_agent import generate_marketing_output
from agents.vc_agent import generate_vc_output

def run_orchestrator(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    print(f"[Orchestrator] Running multi-agent generation for: '{idea}'")
    
    # 1. Product Manager Agent
    pm_out = generate_pm_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    # 2. UX Agent
    ux_out = generate_ux_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    # 3. Business Agent
    biz_out = generate_business_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    # 4. Market Agent
    market_out = generate_market_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    # 5. Engineering Agent
    eng_out = generate_engineering_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    # 6. Marketing Agent
    mkt_out = generate_marketing_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    # 7. VC Agent
    vc_out = generate_vc_output(idea, country, industry, budget, timeline, business_model, language, openai_key)
    
    print("[Orchestrator] Multi-agent generation complete.")
    
    return {
        "pmOutput": pm_out,
        "uxOutput": ux_out,
        "businessOutput": biz_out,
        "marketOutput": market_out,
        "engOutput": eng_out,
        "mktOutput": mkt_out,
        "vcOutput": vc_out
    }
