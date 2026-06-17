"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Zap, 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Database, 
  LineChart, 
  ShieldCheck, 
  CheckCircle,
  HelpCircle
} from "lucide-react";

export default function LandingPage() {
  const [demoIdea, setDemoIdea] = useState("");
  const [demoIndustry, setDemoIndustry] = useState("FinTech");
  const [demoState, setDemoState] = useState<"idle" | "generating" | "complete">("idle");
  const [demoLog, setDemoLog] = useState("");

  const runDemo = () => {
    if (!demoIdea) return;
    setDemoState("generating");
    const steps = [
      "PM Agent: Structuring PRD and setting Roadmap Milestones...",
      "UX Agent: Sketching user personas and detailing wireframe layouts...",
      "Business Agent: Building Lean Canvas and calculating LTV/CAC ratios...",
      "Market Agent: Drafting Competitor Matrix and SWOT analysis...",
      "Engineering Agent: Compiling schema.prisma model and REST specs...",
      "Marketing Agent: Preparing Twitter & LinkedIn copy and SEO checklist...",
      "VC Agent: Preparing investor Pitch deck slides and valuation index..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setDemoLog(steps[currentStep]);
        currentStep++;
      } else {
        clearInterval(interval);
        setDemoState("complete");
      }
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-32">
      {/* Hero Section */}
      <section className="text-center relative py-12 space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-semibold mb-2"
        >
          <Sparkles className="w-3.5 h-3.5" /> Empowering YC Founders with Multi-Agent AI
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-7xl font-heading font-extrabold tracking-tight text-gradient max-w-4xl mx-auto leading-tight"
        >
          Forge Your Startup Idea into an <span className="text-gradient-neon">Investor-Ready Blueprint</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-light"
        >
          Generate full-scale PRDs, UX journey maps, unit economics, engineering architecture schemas, and VC pitch decks in under 60 seconds.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 pt-4"
        >
          <Link href="/dashboard" className="btn-primary flex items-center gap-2 py-3 px-6 text-sm">
            Launch Platform <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#demo" className="btn-secondary py-3 px-6 text-sm">
            Try Simulator
          </a>
        </motion.div>
      </section>

      {/* Interactive Demo Simulator */}
      <section id="demo" className="scroll-mt-24">
        <div className="glass-panel rounded-3xl p-8 max-w-4xl mx-auto relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Terminal className="w-64 h-64 text-primary" />
          </div>

          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-2 text-white">
            Try the AI Forge Simulator
          </h2>
          <p className="text-zinc-400 text-sm mb-6">
            Describe your idea below to watch our 7 specialized agents construct a blueprint draft.
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input 
              type="text" 
              placeholder="e.g. Uber for legal contract reviews..." 
              value={demoIdea}
              onChange={(e) => setDemoIdea(e.target.value)}
              className="flex-1 input-field py-3"
            />
            <select 
              value={demoIndustry} 
              onChange={(e) => setDemoIndustry(e.target.value)}
              className="input-field bg-zinc-900 border-zinc-800 text-zinc-300 py-3"
            >
              <option>FinTech</option>
              <option>AI / SaaS</option>
              <option>HealthTech</option>
              <option>Logistics</option>
            </select>
            <button 
              onClick={runDemo} 
              disabled={demoState === "generating"}
              className="btn-primary py-3 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Generate Preview
            </button>
          </div>

          {demoState === "generating" && (
            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center gap-3 animate-pulse">
              <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
              <span className="text-xs text-zinc-300 font-mono">{demoLog}</span>
            </div>
          )}

          {demoState === "complete" && (
            <div className="p-5 bg-zinc-900/60 border border-[rgba(255,255,255,0.08)] rounded-xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                <span className="text-xs font-semibold text-primary uppercase font-mono">Agent Output Summary</span>
                <span className="text-[10px] text-green-400 bg-green-950/50 border border-green-800 px-1.5 py-0.5 rounded font-mono">Status: Ready</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono text-zinc-300">
                <div>
                  <h4 className="font-bold text-white mb-1">PM Agent PRD Preview</h4>
                  <p className="text-zinc-400">Objective: Deliver automated {demoIndustry.toLowerCase()} legal reviews using semantic agents. TAM: $1.2B.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Business Pricing Preview</h4>
                  <p className="text-zinc-400">Starter: $49/mo, Growth: $149/mo, CAC target: $250. Expected Gross Margin: 82%.</p>
                </div>
              </div>
              <div className="text-center pt-2">
                <Link href="/dashboard" className="text-xs text-primary hover:underline font-semibold flex items-center justify-center gap-1">
                  Explore full features in dashboard <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white">
            Built for Extreme Execution Speed
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Everything you need to conceptualize, model, database, design, and pitch your startup idea.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel rounded-2xl p-6 space-y-4 glass-panel-hover">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <Zap className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="font-heading font-bold text-lg text-white">7 Specialized AI Agents</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Product Managers, UX Designers, Business strategists, Market Researchers, Architects, and VC agents all work concurrently on your startup.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-4 glass-panel-hover">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Database className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-heading font-bold text-lg text-white">Relational DB Schemas</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Generates accurate Prisma databases models, PostgreSQL commands, and complete REST/GraphQL endpoints specifications instantly.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-4 glass-panel-hover">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <LineChart className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="font-heading font-bold text-lg text-white">Financial unit economics</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Get TAM sizing estimates, SWOT charts, revenue models, pricing loops, CAC projections, and mock-analytics tracking dashboards automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Choose the package that aligns with your execution speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Starter Plan */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-zinc-800">
            <div>
              <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Hacker</span>
              <h4 className="font-heading font-bold text-xl text-white mt-1">Free Sandbox</h4>
              <div className="my-4">
                <span className="text-3xl font-extrabold text-white">$0</span>
                <span className="text-xs text-zinc-500"> / forever</span>
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400 border-t border-zinc-800 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> 3 startup blueprint sandboxes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Basic PM, UX & Business agent runs
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Markdown & JSON exports
                </li>
              </ul>
            </div>
            <Link href="/dashboard" className="btn-secondary text-center py-2.5 text-xs mt-6 block">
              Get Started
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-primary/50 ring-1 ring-primary/30 relative">
            <span className="absolute top-[-10px] right-4 bg-primary text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase">
              Most Popular
            </span>
            <div>
              <span className="text-xs text-primary font-bold uppercase tracking-wider">Builder</span>
              <h4 className="font-heading font-bold text-xl text-white mt-1">Pro Founder</h4>
              <div className="my-4">
                <span className="text-3xl font-extrabold text-white">$49</span>
                <span className="text-xs text-zinc-500"> / month</span>
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400 border-t border-zinc-800 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Unlimited startup blueprints
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> All 7 AI Agents fully activated
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> PDF, Word, & Notion Sync exports
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Real-time database schemas and APIs
                </li>
              </ul>
            </div>
            <Link href="/dashboard" className="btn-primary text-center py-2.5 text-xs mt-6 block">
              Subscribe Now
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-zinc-800">
            <div>
              <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Enterprise</span>
              <h4 className="font-heading font-bold text-xl text-white mt-1">Venture Scale</h4>
              <div className="my-4">
                <span className="text-3xl font-extrabold text-white">Custom</span>
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400 border-t border-zinc-800 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Dedicated private model deployments
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Self-hosted Postgres migrations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-primary" /> Custom AI agent instruction overlays
                </li>
              </ul>
            </div>
            <button className="btn-secondary py-2.5 text-xs mt-6">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto space-y-8">
        <h2 className="font-heading font-extrabold text-3xl text-center text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="p-5 glass-panel rounded-xl">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-primary" /> How do the AI agents interact?
            </h4>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed pl-6">
              The orchestrator initiates execution in layers. The PM agent designs the initial objective scope, then pipes details to the UX agent for wireframing, which feeds the Business agent to construct revenue pricing plans. This workflow reduces LLM hallucinations and creates an integrated blueprint.
            </p>
          </div>
          <div className="p-5 glass-panel rounded-xl">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-primary" /> Can I connect my own database or OpenAI key?
            </h4>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed pl-6">
              Absolutely. You can paste your OpenAI API key in the Workspace Settings panel. If present, the app will execute actual live agent cycles using GPT-4o-mini; otherwise, it defaults to our custom semantic model.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
