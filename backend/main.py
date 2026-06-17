import os
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel
from typing import Dict, Any, Optional, List
import io

# Import orchestrator
from agents.orchestrator import run_orchestrator

app = FastAPI(title="IdeaForge AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateRequest(BaseModel):
    idea: str
    country: str
    industry: str
    budget: str
    timeline: str
    business_model: str
    language: str
    openai_key: Optional[str] = None

class ChatRequest(BaseModel):
    project_id: str
    message: str
    current_state: Dict[str, Any]
    tab_context: str
    openai_key: Optional[str] = None

class PitchRequest(BaseModel):
    pitch: str
    industry: str
    openai_key: Optional[str] = None

class LogoRequest(BaseModel):
    name: str
    industry: str

@app.post("/api/generate")
async def generate_project(req: GenerateRequest):
    try:
        results = run_orchestrator(
            idea=req.idea,
            country=req.country,
            industry=req.industry,
            budget=req.budget,
            timeline=req.timeline,
            business_model=req.business_model,
            language=req.language,
            openai_key=req.openai_key
        )
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
async def chat_with_cofounder(req: ChatRequest):
    msg = req.message.lower()
    tab = req.tab_context.lower()
    
    # Custom rule-based chatbot for quick high-quality edits, or OpenAI if key is present
    if req.openai_key:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=req.openai_key)
            prompt = f"""
            You are the IdeaForge AI Co-Founder. The user wants to adjust their startup blueprint in the '{req.tab_context}' tab.
            Current Tab Data: {req.current_state.get(req.tab_context, {})}
            User request: {req.message}
            
            Provide a helpful, professional response. If the request requires modifying data, explain what you updated.
            """
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}]
            )
            return {"response": response.choices[0].message.content}
        except Exception as e:
            print(f"Error calling OpenAI in chat: {e}. Falling back to default handler.")
            
    # Premium Local Fallback Conversational AI Co-Founder
    response_text = ""
    updated_data = None
    
    if "pricing" in msg or "price" in msg:
        response_text = "I have updated the pricing model to include a new premium Enterprise SLA package, and restructured the Growth Tier for better customer conversion rates."
        updated_data = [
            {"name": "Starter Plan", "price": "$39", "frequency": "month", "features": ["Core features", "3 workspaces", "Community Support"]},
            {"name": "Pro Growth Plan", "price": "$129", "frequency": "month", "features": ["All Starter features", "Unlimited workspaces", "Priority SLA (2hr)", "15k API tokens"]},
            {"name": "Enterprise Suite", "price": "Custom", "frequency": "custom", "features": ["Dedicated cluster deployment", "Uptime guarantee SLA (99.99%)", "Custom AI integration support"]}
        ]
    elif "feature" in msg or "roadmap" in msg:
        response_text = "Excellent suggestion. I've added a Phase 4 to the product roadmap covering advanced multi-tenant identity verification APIs."
        updated_data = [
            {"phase": "Phase 1: Foundation (M1-M2)", "milestone": "MVP launch, core authentication, dashboard workspace, and basic database setup.", "status": "In Progress"},
            {"phase": "Phase 2: Acceleration (M3-M4)", "milestone": "Integrate advanced AI agent tools, collaborative commenting, and PDF report downloads.", "status": "Planned"},
            {"phase": "Phase 3: Scale (M5-M6)", "milestone": "Launch enterprise security controls, custom audit trails, and multi-tenant billing models.", "status": "Planned"},
            {"phase": "Phase 4: Ecosystem (M7-M9)", "milestone": "Open API platform, marketplace integrations, and decentralized data storage gateways.", "status": "Planned"}
        ]
    elif "sql" in msg or "database" in msg:
        response_text = "Here is the raw PostgreSQL migration script to initialize the tables:\n\n```sql\nCREATE TABLE \"Workspace\" (\n  \"id\" TEXT NOT NULL PRIMARY KEY,\n  \"name\" TEXT NOT NULL,\n  \"createdAt\" TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n```"
    elif "code" in msg or "api" in msg:
        response_text = "Here is the FastAPI endpoint to fetch team tasks:\n\n```python\n@app.get(\"/api/tasks\")\ndef get_tasks():\n    return {\"tasks\": [{\"id\": 1, \"title\": \"Verify PRD\", \"status\": \"done\"}]}\n```"
    else:
        response_text = f"That is a great insight regarding {req.tab_context}. I recommend we review the current structure, refine our core metrics, and update the Go-to-Market strategy checklist to keep the team aligned."
        
    return {
        "response": response_text,
        "updated_data": updated_data
    }

@app.post("/api/simulate-pitch")
async def simulate_pitch(req: PitchRequest):
    pitch_len = len(req.pitch.split())
    if pitch_len < 10:
        return {
            "score": 30,
            "analysis": "Your pitch is too short. Please provide a detailed elevator pitch or problem-solution statement.",
            "recommendations": ["Add a clear problem statement.", "Explain your unique solution.", "Define your target customer."]
        }
    
    # Scoring algorithm based on contents
    score = 70
    recommendations = []
    
    if "$" in req.pitch or "raise" in req.pitch or "funding" in req.pitch:
        score += 10
    else:
        recommendations.append("Mention your funding target or 'ask' so investors know your capital needs.")
        
    if "competitor" in req.pitch or "market" in req.pitch:
        score += 10
    else:
        recommendations.append("Acknowledge your competition or market size to build credibility.")
        
    if "ai" in req.pitch.lower() or "tech" in req.pitch.lower() or "platform" in req.pitch.lower():
        score += 5
        
    score = min(score, 100)
    
    return {
        "score": score,
        "analysis": f"Strong structure with {pitch_len} words. You have clearly outlined your startup idea within the {req.industry} space.",
        "recommendations": recommendations if recommendations else ["Outstanding! Your pitch is clear, covers the market opportunity, and outlines a specific funding target."]
    }

@app.post("/api/generate-logo")
async def generate_logo(req: LogoRequest):
    # Generates a premium inline SVG Logo based on the name
    name = req.name if req.name else "IdeaForge"
    char = name[0].upper()
    
    # Pick color based on industry
    ind = req.industry.lower()
    color1 = "#3B82F6" # Blue
    color2 = "#8B5CF6" # Purple
    if "fintech" in ind:
        color1 = "#10B981" # Emerald
        color2 = "#059669"
    elif "health" in ind:
        color1 = "#EC4899" # Pink
        color2 = "#F43F5E"
        
    svg_code = f"""<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" rx="28" fill="#09090B"/>
        <rect x="2" y="2" width="116" height="116" rx="26" stroke="url(#paint0_linear)" stroke-width="1.5" stroke-opacity="0.3"/>
        <circle cx="60" cy="60" r="32" fill="url(#paint1_linear)" fill-opacity="0.15"/>
        <circle cx="60" cy="60" r="32" stroke="url(#paint2_linear)" stroke-width="1"/>
        <text x="60" y="68" fill="#FFFFFF" font-family="'Outfit', sans-serif" font-size="28" font-weight="800" text-anchor="middle">{char}</text>
        <defs>
            <linearGradient id="paint0_linear" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FFFFFF" stop-opacity="0.3"/>
                <stop offset="1" stop-color="#FFFFFF" stop-opacity="0.05"/>
            </linearGradient>
            <linearGradient id="paint1_linear" x1="28" y1="28" x2="92" y2="92" gradientUnits="userSpaceOnUse">
                <stop stop-color="{color1}"/>
                <stop offset="1" stop-color="{color2}"/>
            </linearGradient>
            <linearGradient id="paint2_linear" x1="28" y1="28" x2="92" y2="92" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FFFFFF" stop-opacity="0.4"/>
                <stop offset="1" stop-color="{color1}" stop-opacity="0.8"/>
            </linearGradient>
        </defs>
    </svg>"""
    
    return {"svg": svg_code}

@app.post("/api/export")
async def export_blueprint(req: Request):
    data = await req.json()
    format_type = data.get("format", "markdown").lower()
    project_title = data.get("title", "IdeaForge_Startup_Blueprint")
    project_title_safe = "".join([c if c.isalnum() else "_" for c in project_title])
    
    # Parse agent outputs
    pm = data.get("pmOutput", {})
    ux = data.get("uxOutput", {})
    biz = data.get("businessOutput", {})
    mkt = data.get("marketOutput", {})
    eng = data.get("engOutput", {})
    vc = data.get("vcOutput", {})
    
    if format_type == "markdown":
        md = f"""# {project_title} - Startup Blueprint
Generated by IdeaForge AI

## 1. Executive Summary
- **Vision**: {pm.get('vision', 'N/A')}
- **Mission**: {pm.get('mission', 'N/A')}
- **Summary**: {pm.get('executive_summary', 'N/A')}

## 2. Product Requirements Document (PRD)
{pm.get('prd', 'N/A')}

## 3. Tech Stack & Architecture
- **Frontend**: {eng.get('tech_stack', {}).get('Frontend', 'N/A')}
- **Backend**: {eng.get('tech_stack', {}).get('Backend', 'N/A')}
- **Database**: {eng.get('tech_stack', {}).get('Database', 'N/A')}

{eng.get('architecture_overview', '')}

## 4. Market Sizing & SWOT
- **TAM**: {mkt.get('tam', 'N/A')}
- **SAM**: {mkt.get('sam', 'N/A')}
- **SOM**: {mkt.get('som', 'N/A')}

### SWOT
- **Strengths**: {", ".join(mkt.get('swot', {}).get('Strengths', []))}
- **Weaknesses**: {", ".join(mkt.get('swot', {}).get('Weaknesses', []))}
- **Opportunities**: {", ".join(mkt.get('swot', {}).get('Opportunities', []))}
- **Threats**: {", ".join(mkt.get('swot', {}).get('Threats', []))}
"""
        return StreamingResponse(
            io.BytesIO(md.encode("utf-8")),
            media_type="text/markdown",
            headers={"Content-Disposition": f"attachment; filename={project_title_safe}.md"}
        )
        
    elif format_type == "json":
        import json
        json_data = json.dumps(data, indent=2)
        return StreamingResponse(
            io.BytesIO(json_data.encode("utf-8")),
            media_type="application/json",
            headers={"Content-Disposition": f"attachment; filename={project_title_safe}.json"}
        )
        
    elif format_type == "docx":
        # Create docx using python-docx
        try:
            import docx
            doc = docx.Document()
            doc.add_heading(f"{project_title} - Startup Blueprint", 0)
            doc.add_paragraph("Generated by IdeaForge AI")
            
            doc.add_heading("1. Executive Summary", level=1)
            doc.add_paragraph(f"Vision: {pm.get('vision', 'N/A')}")
            doc.add_paragraph(f"Mission: {pm.get('mission', 'N/A')}")
            doc.add_paragraph(pm.get('executive_summary', 'N/A'))
            
            doc.add_heading("2. Technical Stack", level=1)
            for k, v in eng.get('tech_stack', {}).items():
                doc.add_paragraph(f"{k}: {v}")
                
            doc.add_heading("3. Financials & Pricing", level=1)
            for plan in biz.get('pricing_strategy', []):
                doc.add_paragraph(f"{plan.get('name')} - {plan.get('price')}/{plan.get('frequency')}")
                
            file_stream = io.BytesIO()
            doc.save(file_stream)
            file_stream.seek(0)
            
            return StreamingResponse(
                file_stream,
                media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                headers={"Content-Disposition": f"attachment; filename={project_title_safe}.docx"}
            )
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Docx export failed: {e}")
            
    else:
        # Default PDF (simple HTML to pdf / weasyprint if available, but reportlab is robust)
        try:
            from reportlab.lib.pagesizes import letter
            from reportlab.pdfgen import canvas
            
            file_stream = io.BytesIO()
            c = canvas.Canvas(file_stream, pagesize=letter)
            c.setFont("Helvetica-Bold", 24)
            c.drawString(100, 750, f"{project_title} Blueprint")
            c.setFont("Helvetica", 12)
            c.drawString(100, 720, "Generated by IdeaForge AI")
            
            c.setFont("Helvetica-Bold", 14)
            c.drawString(100, 680, "1. Vision & Mission")
            c.setFont("Helvetica", 10)
            c.drawString(100, 660, f"Vision: {pm.get('vision', 'N/A')}")
            c.drawString(100, 640, f"Mission: {pm.get('mission', 'N/A')}")
            
            c.setFont("Helvetica-Bold", 14)
            c.drawString(100, 600, "2. Financial Valuation Summary")
            c.setFont("Helvetica", 10)
            c.drawString(100, 580, f"Valuation Range: {vc.get('valuation_estimate', 'N/A')}")
            c.drawString(100, 560, f"GTM North Star: {pm.get('north_star_metric', 'N/A')}")
            
            c.showPage()
            c.save()
            file_stream.seek(0)
            return StreamingResponse(
                file_stream,
                media_type="application/pdf",
                headers={"Content-Disposition": f"attachment; filename={project_title_safe}.pdf"}
            )
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"PDF export failed: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
