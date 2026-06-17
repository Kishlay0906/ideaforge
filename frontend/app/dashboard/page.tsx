"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useProjectStore } from "../../store/useProjectStore";
import { 
  Plus, 
  Search, 
  Trash2, 
  Layers, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Workflow, 
  ArrowRight,
  Loader2
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockChartData = [
  { name: "Day 1", DAU: 400, MRR: 2400 },
  { name: "Day 5", DAU: 800, MRR: 3200 },
  { name: "Day 10", DAU: 1100, MRR: 4500 },
  { name: "Day 15", DAU: 1500, MRR: 5900 },
  { name: "Day 20", DAU: 1900, MRR: 7200 },
  { name: "Day 25", DAU: 2400, MRR: 9400 },
  { name: "Day 30", DAU: 3200, MRR: 12000 }
];

export default function DashboardPage() {
  const router = useRouter();
  const { projects, setActiveProject, deleteProject } = useProjectStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulated load to demonstrate high quality loading skeletons
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectProject = (project: any) => {
    setActiveProject(project);
    router.push(`/project/${project.id}`);
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.idea.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-pulse">
        <div className="h-10 bg-zinc-900 rounded-lg w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-zinc-900 rounded-xl"></div>
          ))}
        </div>
        <div className="h-[300px] bg-zinc-900 rounded-2xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Dashboard Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-3xl text-white">Startup Dashboard</h1>
          <p className="text-zinc-400 text-sm">Manage workspaces, review generated metrics, and practice pitches.</p>
        </div>
        <Link href="/project/create" className="btn-primary flex items-center gap-2 text-sm self-start">
          <Plus className="w-4.5 h-4.5" /> Forge Startup Idea
        </Link>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-zinc-900">
          <div>
            <span className="text-[11px] text-zinc-500 font-bold uppercase">Workspaces DAU</span>
            <h3 className="text-2xl font-bold text-white mt-1">3,240</h3>
            <span className="text-xs text-green-500 font-medium">+15.4% vs last week</span>
          </div>
          <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-zinc-900">
          <div>
            <span className="text-[11px] text-zinc-500 font-bold uppercase">Estimated MRR</span>
            <h3 className="text-2xl font-bold text-white mt-1">$12,000</h3>
            <span className="text-xs text-green-500 font-medium">+22.1% MoM growth</span>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-zinc-900">
          <div>
            <span className="text-[11px] text-zinc-500 font-bold uppercase">Average LTV</span>
            <h3 className="text-2xl font-bold text-white mt-1">$2,450</h3>
            <span className="text-xs text-zinc-500 font-medium">LTV/CAC ratio: 3.5x</span>
          </div>
          <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20 text-purple-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-zinc-900">
          <div>
            <span className="text-[11px] text-zinc-500 font-bold uppercase">Active AI Runs</span>
            <h3 className="text-2xl font-bold text-white mt-1">{projects.length}</h3>
            <span className="text-xs text-zinc-500 font-medium">100% agent utilization</span>
          </div>
          <div className="p-3 bg-pink-500/10 rounded-xl border border-pink-500/20 text-pink-400">
            <Workflow className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="glass-panel p-6 rounded-2xl border-zinc-900">
        <h3 className="font-heading font-bold text-lg mb-4 text-white">Daily Active Workspaces & MRR Pipeline</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="name" stroke="#52525b" fontSize={11} />
              <YAxis stroke="#52525b" fontSize={11} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#09090b", 
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "12px"
                }} 
              />
              <Line type="monotone" dataKey="DAU" stroke="#3B82F6" strokeWidth={2} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="MRR" stroke="#8B5CF6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Projects list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Projects Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-white">Recent Startup Blueprints</h3>
            <div className="relative w-48">
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field py-1.5 pl-8 pr-3 text-xs w-full"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-zinc-500" />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="glass-panel p-10 rounded-2xl text-center border-dashed border-zinc-800 flex flex-col items-center justify-center">
              <Layers className="w-12 h-12 text-zinc-600 mb-3" />
              <h4 className="font-bold text-white mb-1">No blueprints found</h4>
              <p className="text-zinc-500 text-xs max-w-sm mb-4">Input your idea to let our multi-agent model build a complete corporate architecture document.</p>
              <Link href="/project/create" className="btn-primary py-2 px-4 text-xs">
                Forge Startup Idea
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProjects.map((p) => (
                <div 
                  key={p.id} 
                  className="glass-panel p-4 rounded-xl flex items-center justify-between border-zinc-900 hover:border-zinc-700 cursor-pointer transition-all"
                  onClick={() => handleSelectProject(p)}
                >
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-sm">{p.title}</h4>
                    <p className="text-zinc-500 text-xs line-clamp-1">{p.idea}</p>
                    <div className="flex gap-2.5 pt-1">
                      <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-[10px] text-zinc-400 font-mono">{p.industry}</span>
                      <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-[10px] text-zinc-400 font-mono">{p.country}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                    <button 
                      onClick={() => deleteProject(p.id)}
                      className="p-2 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-900 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <ArrowRight className="w-4 h-4 text-zinc-600" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Templates Panel */}
        <div className="space-y-4">
          <h3 className="font-heading font-bold text-lg text-white">Starter Framework Templates</h3>
          <div className="space-y-3">
            <div className="glass-panel p-4 rounded-xl border-zinc-900 hover:border-zinc-800 transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider font-mono">B2B SaaS</span>
                <h4 className="font-bold text-white text-sm mt-1">Multi-tenant Cloud Suite</h4>
                <p className="text-zinc-500 text-xs mt-1">Preset with tiered membership plans, Stripe subscription modules, and user invitation loops.</p>
              </div>
              <button 
                onClick={() => {
                  setActiveProject(null);
                  router.push("/project/create?template=saas");
                }}
                className="text-xs text-primary font-semibold hover:underline mt-4 flex items-center gap-1"
              >
                Use Template <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="glass-panel p-4 rounded-xl border-zinc-900 hover:border-zinc-800 transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider font-mono">AI Ecosystem</span>
                <h4 className="font-bold text-white text-sm mt-1">Cognitive API Node Hub</h4>
                <p className="text-zinc-500 text-xs mt-1">Preconfigured for asynchronous vector DB structures, open LLM endpoints, and security token policies.</p>
              </div>
              <button 
                onClick={() => {
                  setActiveProject(null);
                  router.push("/project/create?template=ai");
                }}
                className="text-xs text-primary font-semibold hover:underline mt-4 flex items-center gap-1"
              >
                Use Template <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
