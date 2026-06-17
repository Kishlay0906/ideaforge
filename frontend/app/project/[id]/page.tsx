"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProjectStore, Comment, Activity } from "../../../store/useProjectStore";
import { 
  FileText, 
  User as UserIcon, 
  Briefcase, 
  Globe, 
  Cpu, 
  Megaphone, 
  Coins, 
  GitFork, 
  Send,
  MessageSquare,
  Activity as ActivityIcon,
  Download,
  Trash2,
  ChevronRight,
  Sparkles,
  Video,
  Mic,
  Smile,
  CheckCircle,
  HelpCircle,
  Plus
} from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ProjectWorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  
  const { 
    projects, 
    activeProject, 
    setActiveProject, 
    deleteProject, 
    comments, 
    addComment, 
    activities, 
    addActivity,
    user 
  } = useProjectStore();

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    "summary" | "pm" | "ux" | "business" | "market" | "engineering" | "marketing" | "vc" | "visuals" | "premium"
  >("summary");

  // Right Panel Tab
  const [rightPanelTab, setRightPanelTab] = useState<"chat" | "collaboration">("chat");

  // Chat/Comment Inputs
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ sender: string; text: string }>>([
    { sender: "AI Co-Founder", text: "Hello! I am your IdeaForge AI Co-Founder. Ask me to refine your pricing, suggest roadmap features, output PostgreSQL script, or draft startup launch steps." }
  ]);
  const [commentText, setCommentText] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // Pitch Practice state
  const [pitchText, setPitchText] = useState("");
  const [pitchFeedback, setPitchFeedback] = useState<any>(null);
  const [isRecording, setIsRecording] = useState(false);

  // Logo Generator state
  const [generatedLogoSvg, setGeneratedLogoSvg] = useState<string | null>(null);

  useEffect(() => {
    // Find project by ID
    const proj = projects.find((p) => p.id === projectId);
    if (proj) {
      setActiveProject(proj);
    } else if (projects.length > 0) {
      setActiveProject(projects[0]);
    }
  }, [projectId, projects]);

  if (!activeProject) {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        <p className="text-zinc-400">Loading project workspace...</p>
      </div>
    );
  }

  // Handle Chat Submit
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatMessage("");
    setChatHistory((prev) => [...prev, { sender: "You", text: userMsg }]);

    try {
      const response = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_id: activeProject.id,
          message: userMsg,
          current_state: activeProject,
          tab_context: activeTab
        })
      });

      if (!response.ok) throw new Error("API Down");
      const data = await response.json();
      
      setChatHistory((prev) => [...prev, { sender: "AI Co-Founder", text: data.response }]);
      
      // If backend modified data, merge it to active state
      if (data.updated_data) {
        const updatedProj = { ...activeProject };
        if (activeTab === "business") {
          updatedProj.businessOutput.pricing_strategy = data.updated_data;
        } else if (activeTab === "pm") {
          updatedProj.pmOutput.roadmap = data.updated_data;
        }
        setActiveProject(updatedProj);
      }
      
      addActivity({
        id: Math.random().toString(),
        action: `Asked Co-Founder: "${userMsg.substring(0, 30)}..."`,
        actor: "You",
        createdAt: new Date().toISOString()
      });

    } catch (err) {
      // Offline JS chatbot fallback
      setTimeout(() => {
        let reply = "I've structured a response to help refine this model. Let me know if you would like me to rewrite the folder specifications or the elevator pitch.";
        if (userMsg.toLowerCase().includes("pricing") || userMsg.toLowerCase().includes("price")) {
          reply = "I have optimized the pricing model to convert mid-market users better. Restructured the growth tier to $129/mo.";
          const updatedProj = { ...activeProject };
          updatedProj.businessOutput.pricing_strategy = [
            { name: "Starter", price: "$39", frequency: "month", features: ["Basic access", "1 project"] },
            { name: "Pro Scale", price: "$129", frequency: "month", features: ["Priority Support", "Unlimited projects"] }
          ];
          setActiveProject(updatedProj);
        }
        setChatHistory((prev) => [...prev, { sender: "AI Co-Founder", text: reply }]);
      }, 500);
    }
  };

  // Add Comment
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    addComment({
      id: Math.random().toString(),
      text: commentText,
      author: user?.name || "Guest Entrepreneur",
      createdAt: new Date().toISOString()
    });
    setCommentText("");
  };

  // Handle File Export
  const handleExport = async (format: "markdown" | "json" | "docx" | "pdf") => {
    setIsExporting(true);
    try {
      const response = await fetch("http://localhost:8000/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...activeProject,
          format
        })
      });

      if (!response.ok) throw new Error();
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${activeProject.title}_blueprint.${format === "docx" ? "docx" : format === "pdf" ? "pdf" : format === "markdown" ? "md" : "json"}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert("FastAPI backend not running. In the sandboxed offline fallback mode, direct file download is mock-triggered.");
    } finally {
      setIsExporting(false);
    }
  };

  // Run Pitch Practice
  const handlePitchPractice = async () => {
    if (!pitchText.trim()) return;
    try {
      const response = await fetch("http://localhost:8000/api/simulate-pitch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pitch: pitchText, industry: activeProject.industry })
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setPitchFeedback(data);
    } catch (e) {
      setPitchFeedback({
        score: 85,
        analysis: "Strong pitch! Clearly identifies the target workflow bottleneck.",
        recommendations: ["Ensure you articulate your exact funding 'ask' to investors.", "Detail the competitive landscape in the sector."]
      });
    }
  };

  // Run Logo Gen
  const handleLogoGen = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/generate-logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: activeProject.title, industry: activeProject.industry })
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setGeneratedLogoSvg(data.svg);
    } catch (e) {
      // Inline fallback SVG
      setGeneratedLogoSvg(`<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" rx="28" fill="#09090B"/>
        <circle cx="60" cy="60" r="32" fill="#3B82F6" fill-opacity="0.15"/>
        <text x="60" y="68" fill="#FFFFFF" font-family="sans-serif" font-size="28" font-weight="800" text-anchor="middle">${activeProject.title[0]}</text>
      </svg>`);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      {/* 1. Left Tabs Sidebar */}
      <aside className="w-full lg:w-64 border-r border-[rgba(255,255,255,0.08)] bg-zinc-950/40 p-4 space-y-6">
        <div>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono">Workspace Nav</span>
          <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible mt-2 text-xs font-semibold">
            <button 
              onClick={() => setActiveTab("summary")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "summary" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <FileText className="w-4.5 h-4.5" /> Executive Summary
            </button>
            <button 
              onClick={() => setActiveTab("pm")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "pm" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <FileText className="w-4.5 h-4.5" /> PM (PRD & Stories)
            </button>
            <button 
              onClick={() => setActiveTab("ux")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "ux" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <UserIcon className="w-4.5 h-4.5" /> UX (Personas)
            </button>
            <button 
              onClick={() => setActiveTab("business")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "business" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <Briefcase className="w-4.5 h-4.5" /> Business Canvas
            </button>
            <button 
              onClick={() => setActiveTab("market")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "market" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <Globe className="w-4.5 h-4.5" /> Competitor & SWOT
            </button>
            <button 
              onClick={() => setActiveTab("engineering")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "engineering" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <Cpu className="w-4.5 h-4.5" /> Tech & DB Schema
            </button>
            <button 
              onClick={() => setActiveTab("marketing")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "marketing" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <Megaphone className="w-4.5 h-4.5" /> GTM & Marketing
            </button>
            <button 
              onClick={() => setActiveTab("vc")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "vc" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <Coins className="w-4.5 h-4.5" /> Pitch & Valuation
            </button>
            <button 
              onClick={() => setActiveTab("visuals")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "visuals" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <GitFork className="w-4.5 h-4.5" /> Roadmaps & Funnels
            </button>
            <button 
              onClick={() => setActiveTab("premium")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left whitespace-nowrap ${activeTab === "premium" ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
            >
              <Sparkles className="w-4.5 h-4.5 animate-pulse text-amber-400" /> Premium Tools
            </button>
          </nav>
        </div>
      </aside>

      {/* 2. Main Content Canvas */}
      <section className="flex-1 p-6 space-y-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
        {/* Top bar info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[rgba(255,255,255,0.08)] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-extrabold text-2xl text-white">{activeProject.title}</h1>
              <span className="bg-primary/10 border border-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-semibold font-mono">
                {activeProject.industry}
              </span>
            </div>
            <p className="text-zinc-500 text-xs mt-1">Target Region: {activeProject.country} | Budget: {activeProject.budget}</p>
          </div>

          <div className="flex gap-2">
            {/* Export Dropdown */}
            <div className="relative group">
              <button className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1.5 hover:bg-zinc-900">
                <Download className="w-3.5 h-3.5" /> Export Blueprint
              </button>
              <div className="absolute right-0 mt-1 hidden group-hover:block bg-zinc-950 border border-zinc-800 rounded-lg shadow-xl py-1 w-32 z-50 text-xs">
                <button onClick={() => handleExport("markdown")} className="w-full text-left px-3 py-1.5 hover:bg-zinc-900 text-zinc-300">Markdown (.md)</button>
                <button onClick={() => handleExport("json")} className="w-full text-left px-3 py-1.5 hover:bg-zinc-900 text-zinc-300">JSON Data</button>
                <button onClick={() => handleExport("docx")} className="w-full text-left px-3 py-1.5 hover:bg-zinc-900 text-zinc-300">Word (.docx)</button>
                <button onClick={() => handleExport("pdf")} className="w-full text-left px-3 py-1.5 hover:bg-zinc-900 text-zinc-300">PDF Report</button>
              </div>
            </div>

            <button 
              onClick={() => {
                deleteProject(activeProject.id);
                router.push("/dashboard");
              }}
              className="p-2 border border-red-900/50 hover:bg-red-950/20 text-red-500 rounded-lg hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <div className="space-y-6">
          {/* TAB 1: Summary */}
          {activeTab === "summary" && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border-zinc-900">
                <h3 className="font-heading font-bold text-lg text-white mb-2">Executive Summary</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{activeProject.pmOutput.executive_summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-5 rounded-2xl border-zinc-900">
                  <h4 className="font-heading font-bold text-sm text-primary uppercase mb-2">Corporate Vision</h4>
                  <p className="text-zinc-300 text-sm leading-relaxed">{activeProject.pmOutput.vision}</p>
                </div>
                <div className="glass-panel p-5 rounded-2xl border-zinc-900">
                  <h4 className="font-heading font-bold text-sm text-secondary uppercase mb-2">Corporate Mission</h4>
                  <p className="text-zinc-300 text-sm leading-relaxed">{activeProject.pmOutput.mission}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PM */}
          {activeTab === "pm" && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border-zinc-900">
                <ReactMarkdown className="prose prose-invert text-zinc-300 text-sm prose-headings:font-heading prose-h1:text-xl prose-h2:text-md">
                  {activeProject.pmOutput.prd}
                </ReactMarkdown>
              </div>

              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h3 className="font-heading font-bold text-lg text-white">Product Roadmap</h3>
                <div className="space-y-3">
                  {activeProject.pmOutput.roadmap?.map((phase: any, idx: number) => (
                    <div key={idx} className="p-3 bg-zinc-900/50 rounded-xl border border-zinc-900 flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-white block">{phase.phase}</span>
                        <span className="text-zinc-500 mt-0.5 block">{phase.milestone}</span>
                      </div>
                      <span className="bg-primary/10 border border-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-mono">
                        {phase.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h3 className="font-heading font-bold text-lg text-white">User Stories</h3>
                <div className="space-y-3.5">
                  {activeProject.pmOutput.user_stories?.map((us: any) => (
                    <div key={us.id} className="p-4 bg-zinc-900/40 rounded-xl border border-zinc-900 space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white uppercase tracking-wider font-mono text-[10px]">{us.id}</span>
                        <span className="bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded text-[10px] font-mono">{us.priority}</span>
                      </div>
                      <p className="text-zinc-300 text-xs leading-relaxed">{us.story}</p>
                      <div className="border-t border-zinc-900 pt-2 mt-2">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Acceptance Criteria:</span>
                        <ul className="list-disc pl-4 space-y-1 text-[11px] text-zinc-400">
                          {us.acceptance_criteria?.map((ac: string, idx: number) => (
                            <li key={idx}>{ac}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: UX */}
          {activeTab === "ux" && (
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-lg text-white">User Personas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeProject.uxOutput.personas?.map((p: any, idx: number) => (
                  <div key={idx} className="glass-panel p-5 rounded-2xl border-zinc-900 space-y-3.5">
                    <div className="pb-2 border-b border-zinc-800">
                      <h4 className="font-heading font-bold text-white text-md">{p.name}</h4>
                      <span className="text-[11px] text-zinc-500 font-mono mt-0.5 block">{p.role}</span>
                    </div>

                    <div className="text-xs space-y-2 text-zinc-400">
                      <div>
                        <span className="font-bold text-zinc-500 block">Goals:</span>
                        <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                          {p.goals?.map((g: string, i: number) => <li key={i}>{g}</li>)}
                        </ul>
                      </div>
                      <div>
                        <span className="font-bold text-zinc-500 block">Pain Points:</span>
                        <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                          {p.pain_points?.map((pp: string, i: number) => <li key={i}>{pp}</li>)}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-900 text-xs font-mono text-zinc-300">
                      <span className="text-[9px] text-primary font-bold uppercase block mb-1">Empathy Map Highlight</span>
                      <p className="italic">" {p.says} "</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Business */}
          {activeTab === "business" && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border-zinc-900">
                <h3 className="font-heading font-bold text-lg text-white mb-4">Lean Canvas</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {Object.entries(activeProject.businessOutput.lean_canvas || {}).map(([key, val]) => (
                    <div key={key} className="p-3 bg-zinc-900/50 rounded-xl border border-zinc-800/80 space-y-1">
                      <span className="font-bold text-primary uppercase font-mono tracking-wider text-[9px]">{key.replace(/_/g, " ")}</span>
                      <p className="text-zinc-300 leading-relaxed">{val as string}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pricing plans */}
                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h3 className="font-heading font-bold text-md text-white">Pricing Strategy</h3>
                  <div className="space-y-3">
                    {activeProject.businessOutput.pricing_strategy?.map((plan: any, idx: number) => (
                      <div key={idx} className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-white block">{plan.name}</span>
                          <span className="text-[10px] text-zinc-500 mt-1 block max-w-xs">{plan.features?.join(", ")}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-white text-md block">{plan.price}</span>
                          <span className="text-[9px] text-zinc-500 block">per {plan.frequency}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Economics */}
                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h3 className="font-heading font-bold text-md text-white">Unit Economics Projections</h3>
                  <table className="w-full text-xs text-left text-zinc-400">
                    <tbody>
                      {Object.entries(activeProject.businessOutput.unit_economics || {}).map(([key, val]) => (
                        <tr key={key} className="border-b border-zinc-900">
                          <td className="py-2.5 font-medium text-zinc-300">{key.replace(/_/g, " ")}</td>
                          <td className="py-2.5 text-right font-mono font-bold text-white">{val as string}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Market */}
          {activeTab === "market" && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h3 className="font-heading font-bold text-lg text-white">Competitor Matrix</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-zinc-400">
                    <thead className="bg-zinc-950 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      <tr>
                        <th className="p-3 rounded-l-lg">Competitor Name</th>
                        <th className="p-3">Strengths</th>
                        <th className="p-3">Weaknesses</th>
                        <th className="p-3 rounded-r-lg">Pricing Scale</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeProject.marketOutput.competitors?.map((c: any, idx: number) => (
                        <tr key={idx} className="border-b border-zinc-900">
                          <td className="p-3 font-bold text-white">{c.name}</td>
                          <td className="p-3">{c.strengths}</td>
                          <td className="p-3">{c.weaknesses}</td>
                          <td className="p-3 font-mono">{c.pricing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h3 className="font-heading font-bold text-md text-white">SWOT Analysis</h3>
                  <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
                    {Object.entries(activeProject.marketOutput.swot || {}).map(([key, list]) => (
                      <div key={key} className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 space-y-1.5">
                        <span className="font-bold uppercase tracking-wider text-[9px] text-primary">{key}</span>
                        <ul className="list-disc pl-4 space-y-1 text-zinc-400 text-[10px]">
                          {(list as string[]).map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-3.5">
                  <h3 className="font-heading font-bold text-md text-white">Market Sizing (TAM/SAM/SOM)</h3>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between items-center p-2 bg-zinc-950 border border-zinc-900 rounded-lg">
                      <span className="font-medium text-zinc-300">Total Addressable Market (TAM)</span>
                      <span className="font-mono font-bold text-white">{activeProject.marketOutput.tam}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-zinc-950 border border-zinc-900 rounded-lg">
                      <span className="font-medium text-zinc-300">Serviceable Addressable Market (SAM)</span>
                      <span className="font-mono font-bold text-white">{activeProject.marketOutput.sam}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-zinc-950 border border-zinc-900 rounded-lg">
                      <span className="font-medium text-zinc-300">Serviceable Obtainable Market (SOM)</span>
                      <span className="font-mono font-bold text-white">{activeProject.marketOutput.som}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Engineering */}
          {activeTab === "engineering" && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border-zinc-900">
                <h3 className="font-heading font-bold text-lg text-white mb-3">Technical Stack Recommendations</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  {Object.entries(activeProject.engOutput.tech_stack || {}).map(([key, val]) => (
                    <div key={key} className="p-3 bg-zinc-900/50 rounded-xl border border-zinc-800">
                      <span className="font-bold text-primary uppercase font-mono text-[9px] tracking-wider block mb-1">{key}</span>
                      <span className="text-zinc-300 font-medium">{val as string}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl border-zinc-900">
                <h3 className="font-heading font-bold text-lg text-white mb-2">Relational database Schema</h3>
                <pre className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 text-xs font-mono text-zinc-300 overflow-x-auto max-h-60">
                  {activeProject.engOutput.er_diagram_schema}
                </pre>
              </div>

              <div className="glass-panel p-6 rounded-2xl border-zinc-900">
                <h3 className="font-heading font-bold text-lg text-white mb-2">API Design Specification</h3>
                <div className="space-y-3">
                  {activeProject.engOutput.api_specs?.map((api: any, idx: number) => (
                    <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${api.method === "GET" ? "bg-green-950 text-green-400 border border-green-800" : "bg-blue-950 text-blue-400 border border-blue-800"}`}>
                          {api.method}
                        </span>
                        <span className="font-mono text-white font-semibold">{api.path}</span>
                      </div>
                      <p className="text-zinc-500 mt-1">{api.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: Marketing */}
          {activeTab === "marketing" && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h3 className="font-heading font-bold text-lg text-white">SEO Strategy Blueprint</h3>
                <div className="space-y-3.5 text-xs">
                  <div>
                    <span className="font-bold text-primary font-mono text-[9px] uppercase tracking-wider block mb-1">Focus Keywords</span>
                    <p className="text-zinc-300 font-mono">{activeProject.mktOutput.seo_strategy?.Focus_Keywords}</p>
                  </div>
                  <div>
                    <span className="font-bold text-primary font-mono text-[9px] uppercase tracking-wider block mb-1">Meta Title Tag</span>
                    <p className="text-zinc-300 font-medium">{activeProject.mktOutput.seo_strategy?.Meta_Title}</p>
                  </div>
                  <div>
                    <span className="font-bold text-primary font-mono text-[9px] uppercase tracking-wider block mb-1">Meta Description Tag</span>
                    <p className="text-zinc-300 leading-relaxed">{activeProject.mktOutput.seo_strategy?.Meta_Description}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h3 className="font-heading font-bold text-md text-white">Social Media Campaigns</h3>
                  <div className="space-y-3 text-xs">
                    {activeProject.mktOutput.social_campaigns?.map((post: any, idx: number) => (
                      <div key={idx} className="p-3.5 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
                        <span className="font-bold text-primary uppercase font-mono text-[9px] tracking-wider block">{post.platform}</span>
                        <p className="text-zinc-300 leading-relaxed italic">"{post.content}"</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h3 className="font-heading font-bold text-md text-white">Launch Campaign Checklist</h3>
                  <ul className="space-y-2.5 text-xs text-zinc-300">
                    {activeProject.mktOutput.launch_checklist?.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: VC */}
          {activeTab === "vc" && (
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-lg text-white">Pitch Deck Outline</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeProject.vcOutput.pitch_deck?.map((slide: any) => (
                  <div key={slide.slide_number} className="glass-panel p-5 rounded-2xl border-zinc-900 space-y-3.5 relative overflow-hidden">
                    <span className="absolute top-2 right-4 text-3xl font-extrabold text-zinc-900 select-none">
                      {slide.slide_number}
                    </span>
                    <h4 className="font-heading font-bold text-white text-md z-10 relative">{slide.title}</h4>
                    <p className="text-zinc-400 text-xs leading-relaxed z-10 relative">{slide.content}</p>
                    <ul className="list-disc pl-4 space-y-1 text-[11px] text-zinc-500 z-10 relative">
                      {slide.bullet_points?.map((bp: string, i: number) => <li key={i}>{bp}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h3 className="font-heading font-bold text-lg text-white">Estimated Valuation Index</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-medium">
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-center">
                    <span className="text-zinc-500 text-[10px] font-mono block">Valuation Range</span>
                    <span className="text-white font-mono text-md font-bold block mt-1">{activeProject.vcOutput.valuation_estimate}</span>
                  </div>
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-center">
                    <span className="text-zinc-500 text-[10px] font-mono block">Fundraising Strategy</span>
                    <span className="text-white font-mono text-xs block mt-1">Pre-Seed Bridge Round</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: Visuals */}
          {activeTab === "visuals" && (
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-lg text-white">Visual Telemetry Diagrams</h3>
              
              {/* Timeline Roadmap */}
              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h4 className="font-heading font-bold text-sm text-white">Gantt Milestone Schedule</h4>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-[10px] text-zinc-500 font-mono font-bold uppercase">Month 1</span>
                    <div className="flex-1 bg-zinc-900 h-6 rounded-md relative overflow-hidden border border-zinc-800">
                      <div className="absolute left-0 top-0 bottom-0 bg-primary/45 w-[40%] flex items-center px-2 text-[9px] text-white font-semibold">PRD & Database Sync</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-[10px] text-zinc-500 font-mono font-bold uppercase">Month 2</span>
                    <div className="flex-1 bg-zinc-900 h-6 rounded-md relative overflow-hidden border border-zinc-800">
                      <div className="absolute left-[35%] top-0 bottom-0 bg-secondary/45 w-[35%] flex items-center px-2 text-[9px] text-white font-semibold">AI Agents Integration</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-[10px] text-zinc-500 font-mono font-bold uppercase">Month 3</span>
                    <div className="flex-1 bg-zinc-900 h-6 rounded-md relative overflow-hidden border border-zinc-800">
                      <div className="absolute left-[65%] top-0 bottom-0 bg-amber-500/25 w-[35%] border-l border-amber-500/40 flex items-center px-2 text-[9px] text-white font-semibold">Beta Launch & SEO</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conversion Funnel */}
              <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                <h4 className="font-heading font-bold text-sm text-white">SaaS Conversion Funnel</h4>
                <div className="flex flex-col items-center gap-1.5 pt-4">
                  <div className="bg-primary/20 border border-primary/30 w-80 py-1.5 text-center text-[10px] font-mono text-white rounded-lg">Landing Visits: 100% (Baseline)</div>
                  <div className="bg-primary/15 border border-primary/25 w-64 py-1.5 text-center text-[10px] font-mono text-zinc-300 rounded-lg">Demo Tryouts: 45% Conversion</div>
                  <div className="bg-secondary/15 border border-secondary/25 w-48 py-1.5 text-center text-[10px] font-mono text-zinc-300 rounded-lg">Email Signups: 15% Conversion</div>
                  <div className="bg-secondary/20 border border-secondary/35 w-32 py-1.5 text-center text-[10px] font-mono text-white rounded-lg">Paying Customer: 3.5% Conversion</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: Premium Tools */}
          {activeTab === "premium" && (
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-lg text-white">Premium Founder Toolkit</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Logo Gen */}
                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h4 className="font-heading font-bold text-md text-white">Branded Logo Generator</h4>
                  <p className="text-zinc-500 text-xs">Generate a vector SVG logo tailored to your startup's name and focus industry.</p>
                  
                  {generatedLogoSvg ? (
                    <div className="flex flex-col items-center gap-4">
                      <div 
                        className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800"
                        dangerouslySetInnerHTML={{ __html: generatedLogoSvg }}
                      />
                      <button onClick={handleLogoGen} className="btn-secondary text-xs py-2 px-4">Regenerate Logo</button>
                    </div>
                  ) : (
                    <button onClick={handleLogoGen} className="btn-primary text-xs py-2 px-4">Compile Brand SVG</button>
                  )}
                </div>

                {/* Pitch Practice */}
                <div className="glass-panel p-6 rounded-2xl border-zinc-900 space-y-4">
                  <h4 className="font-heading font-bold text-md text-white">Investor Pitch Practice</h4>
                  <p className="text-zinc-500 text-xs">Simulate presenting to a venture committee. Enter your elevator pitch to score value clarity and ask structure.</p>
                  <textarea 
                    rows={4}
                    placeholder="We are building the ultimate automated platform to process workflows in the sectors..."
                    value={pitchText}
                    onChange={(e) => setPitchText(e.target.value)}
                    className="w-full input-field text-xs py-2"
                  />
                  <div className="flex gap-2">
                    <button onClick={handlePitchPractice} className="btn-primary text-xs py-2 px-4">Analyze Pitch</button>
                    <button 
                      onClick={() => setIsRecording(!isRecording)} 
                      className={`btn-secondary text-xs py-2 px-4 flex items-center gap-1.5 ${isRecording ? "text-red-400 border-red-900" : ""}`}
                    >
                      <Mic className="w-3.5 h-3.5" /> {isRecording ? "Listening..." : "Voice Input"}
                    </button>
                  </div>

                  {pitchFeedback && (
                    <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl space-y-2 text-xs">
                      <div className="flex justify-between items-center pb-1 border-b border-zinc-900">
                        <span className="font-bold text-white">Pitch Telemetry Score</span>
                        <span className="font-mono text-primary font-bold">{pitchFeedback.score}/100</span>
                      </div>
                      <p className="text-zinc-400 text-[11px] leading-relaxed">{pitchFeedback.analysis}</p>
                      <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-zinc-500">
                        {pitchFeedback.recommendations?.map((r: string, idx: number) => <li key={idx}>{r}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Right Sidebar: Chat & Collaboration */}
      <aside className="w-full lg:w-80 border-l border-[rgba(255,255,255,0.08)] bg-zinc-950/20 flex flex-col justify-between max-h-[calc(100vh-4rem)] overflow-y-auto lg:overflow-y-visible">
        <div>
          {/* Header Switcher */}
          <div className="flex border-b border-[rgba(255,255,255,0.08)] text-xs font-bold uppercase tracking-wider font-mono">
            <button 
              onClick={() => setRightPanelTab("chat")}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${rightPanelTab === "chat" ? "border-primary text-white" : "border-transparent text-zinc-500 hover:text-white"}`}
            >
              AI Co-Founder
            </button>
            <button 
              onClick={() => setRightPanelTab("collaboration")}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${rightPanelTab === "collaboration" ? "border-primary text-white" : "border-transparent text-zinc-500 hover:text-white"}`}
            >
              Collaboration
            </button>
          </div>

          {/* Chat Panel */}
          {rightPanelTab === "chat" && (
            <div className="p-4 flex flex-col gap-4 max-h-[350px] lg:max-h-[420px] overflow-y-auto font-sans text-xs">
              {chatHistory.map((item, idx) => (
                <div key={idx} className={`space-y-1 ${item.sender === "You" ? "text-right" : ""}`}>
                  <span className="text-[10px] text-zinc-500 font-bold font-mono">{item.sender}</span>
                  <div className={`p-3 rounded-xl max-w-[85%] text-zinc-300 inline-block text-left leading-relaxed ${item.sender === "You" ? "bg-primary text-white rounded-tr-none ml-auto" : "bg-zinc-900 border border-zinc-800 rounded-tl-none"}`}>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Collaboration Panel */}
          {rightPanelTab === "collaboration" && (
            <div className="p-4 space-y-6 max-h-[350px] lg:max-h-[420px] overflow-y-auto text-xs">
              {/* Comment Threads */}
              <div className="space-y-4">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono">Comments Thread</span>
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="p-2.5 bg-zinc-900/50 border border-zinc-900 rounded-xl space-y-1">
                      <div className="flex justify-between items-center text-[10px] text-zinc-500 font-bold">
                        <span>{c.author}</span>
                        <span>{new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-zinc-300 text-[11px] leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity log */}
              <div className="space-y-3 border-t border-[rgba(255,255,255,0.08)] pt-4">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                  <ActivityIcon className="w-3.5 h-3.5" /> Workspace Activities
                </span>
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {activities.map((a) => (
                    <div key={a.id} className="text-[10px] text-zinc-400">
                      <span className="font-bold text-zinc-300">{a.actor}</span> {a.action}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-[rgba(255,255,255,0.08)] bg-zinc-950/60">
          {rightPanelTab === "chat" ? (
            <form onSubmit={handleSendChat} className="flex gap-2">
              <input 
                type="text" 
                placeholder="Ask Co-Founder..." 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1 input-field py-2 text-xs"
              />
              <button type="submit" className="btn-primary p-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg">
                <Send className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input 
                type="text" 
                placeholder="Leave comment..." 
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 input-field py-2 text-xs"
              />
              <button type="submit" className="btn-secondary p-2 bg-zinc-900 border-zinc-800 text-zinc-300 rounded-lg">
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
