import os
from pydantic import BaseModel, Field
from typing import List, Dict, Any

class APIRoute(BaseModel):
    method: str
    path: str
    description: str
    request_body: str
    response_body: str

class EngineeringOutput(BaseModel):
    tech_stack: Dict[str, str]
    architecture_overview: str
    er_diagram_schema: str
    folder_structure: str
    api_specs: List[APIRoute]

def get_mock_engineering(idea: str, industry: str) -> Dict[str, Any]:
    return {
        "tech_stack": {
            "Frontend": "Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Zustand, React Hook Form",
            "Backend": "FastAPI (Python 3.11+), Uvicorn",
            "Database": "PostgreSQL with Prisma ORM",
            "Authentication": "Clerk (Next.js client middleware)",
            "Storage": "Supabase Storage bucket",
            "AI_Inference": "OpenAI API (GPT-4o / gpt-4o-mini)",
            "Hosting": "Vercel (Frontend), Railway / Render (Backend), Supabase (Database)"
        },
        "architecture_overview": """### System Architecture
The application follows a decoupled client-server architecture:
1. **Presentation Layer (Next.js)**: Server-side rendered pages with client-side interactive tabs, utilizing Zustand for global workspace state.
2. **API Layer (FastAPI)**: Asynchronous router that handles file uploading, reports PDF compilation, and routes multi-agent orchestration.
3. **Database Layer (Prisma + Postgres)**: Relational schema to maintain state, user activity logs, and workspace comments.
4. **AI Layer (OpenAI)**: Handles semantic formatting and custom synthesis pipelines asynchronously.
""",
        "er_diagram_schema": """```prisma
// Prisma Schema Definition

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  projects  Project[]
}

model Project {
  id            String   @id @default(uuid())
  title         String
  industry      String
  idea          String
  budget        String
  timeline      String
  language      String
  businessModel String
  country       String
  pmOutput      String   // Stringified JSON containing PRD / Roadmap
  uxOutput      String   // Stringified JSON containing Personas / Journeys
  businessOutput String  // Stringified JSON containing Canvas / Economics
  marketOutput  String   // Stringified JSON containing Competitor / SWOT
  engOutput     String   // Stringified JSON containing Tech Stack / Schemas
  mktOutput     String   // Stringified JSON containing Launch Plan / SEO
  vcOutput      String   // Stringified JSON containing Pitch Deck / Valuations
  comments      Comment[]
  activities    Activity[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  userId        String
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model Comment {
  id        String   @id @default(uuid())
  text      String
  author    String
  projectId String
  project   Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
}

model Activity {
  id        String   @id @default(uuid())
  action    String
  actor     String
  projectId String
  project   Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
}
```
""",
        "folder_structure": """```text
ideaforge-ai/
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── project/
│   │   │   ├── create/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/
│   │   └── workspace/
│   ├── store/
│   │   └── useProjectStore.ts
│   ├── package.json
│   └── tsconfig.json
├── backend/
│   ├── agents/
│   │   ├── orchestrator.py
│   │   ├── pm_agent.py
│   │   └── ...
│   ├── main.py
│   └── requirements.txt
└── prisma/
    └── schema.prisma
```
""",
        "api_specs": [
            {
                "method": "POST",
                "path": "/api/generate",
                "description": "Trigger multi-agent workspace generation",
                "request_body": '{"idea": "string", "industry": "string", "budget": "string", ...}',
                "response_body": '{"project_id": "string", "pmOutput": {}, "uxOutput": {}, ...}'
            },
            {
                "method": "POST",
                "path": "/api/chat",
                "description": "Interacts with AI Co-Founder to modify specific fields in the blueprint",
                "request_body": '{"project_id": "string", "message": "string", "tab_context": "string"}',
                "response_body": '{"response": "string", "updated_data": {}}'
            }
        ]
    }

def generate_engineering_output(idea: str, country: str, industry: str, budget: str, timeline: str, business_model: str, language: str, openai_key: str = None) -> Dict[str, Any]:
    if not openai_key:
        return get_mock_engineering(idea, industry)
    
    try:
        from openai import OpenAI
        client = OpenAI(api_key=openai_key)
        prompt = f"""
        You are a Staff Software Architect Agent.
        Generate tech stack, system architecture overview, database ER schema (in Prisma format), folder structure tree, and API route specs for:
        Startup Idea: {idea}
        Industry: {industry}
        
        Provide highly professional, realistic content. Output in JSON matching the EngineeringOutput schema.
        """
        response = client.beta.chat.completions.parse(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format=EngineeringOutput
        )
        return response.choices[0].message.parsed.model_dump()
    except Exception as e:
        print(f"Error in Engineering Agent OpenAI generation: {e}. Falling back to mock.")
        return get_mock_engineering(idea, industry)
