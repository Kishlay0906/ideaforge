"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useProjectStore } from "../store/useProjectStore";
import { 
  Bell, 
  Settings, 
  LogOut, 
  User as UserIcon, 
  Compass, 
  LayoutDashboard, 
  HelpCircle,
  X
} from "lucide-react";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const { user, notifications, logout, clearNotifications } = useProjectStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState("Default Workspace");

  return (
    <>
      {/* Global Header */}
      <header className="sticky top-0 z-40 border-b border-[rgba(255,255,255,0.08)] bg-[rgba(3,3,3,0.7)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                I
              </div>
              <span className="font-heading font-extrabold text-lg tracking-wider text-white">
                IdeaForge <span className="text-primary">AI</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-zinc-400">
              <Link href="/" className="hover:text-white transition-colors flex items-center gap-1.5">
                <Compass className="w-4 h-4" /> Discover
              </Link>
              <Link href="/dashboard" className="hover:text-white transition-colors flex items-center gap-1.5">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Workspace Select */}
            <div className="hidden sm:block">
              <select 
                value={activeWorkspace} 
                onChange={(e) => setActiveWorkspace(e.target.value)}
                className="bg-zinc-900 border border-[rgba(255,255,255,0.08)] rounded-md px-2 py-1 text-xs text-zinc-300 outline-none"
              >
                <option>Default Workspace</option>
                <option>Moonshot Projects</option>
                <option>Enterprise Lab</option>
              </select>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg hover:bg-zinc-900 border border-[rgba(255,255,255,0.05)] text-zinc-400 hover:text-white transition-all relative"
              >
                <Bell className="w-4.5 h-4.5" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 glass-panel rounded-xl p-4 shadow-xl z-50 text-sm animate-float-slow">
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-[rgba(255,255,255,0.08)]">
                    <span className="font-bold text-white">Notifications</span>
                    <button 
                      onClick={clearNotifications}
                      className="text-xs text-primary hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-zinc-500 text-center py-4">No new updates</div>
                    ) : (
                      notifications.map((n, idx) => (
                        <div key={idx} className="p-2 bg-zinc-900/50 rounded-lg text-zinc-300 border border-zinc-900">
                          {n}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-lg hover:bg-zinc-900 border border-[rgba(255,255,255,0.05)] text-zinc-400 hover:text-white transition-all"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>

            {/* User Profile */}
            {user?.loggedIn ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-800 border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-sm font-semibold text-zinc-300">
                  {user.name[0].toUpperCase()}
                </div>
                <button 
                  onClick={logout}
                  className="p-2 rounded-lg hover:bg-zinc-900 border border-[rgba(255,255,255,0.05)] text-zinc-400 hover:text-red-400 transition-all"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              </div>
            ) : (
              <Link href="/dashboard" className="btn-primary py-1 px-4 text-sm">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <main className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.08)] bg-zinc-950 py-10 text-center text-sm text-zinc-500">
        <p>&copy; {new Date().getFullYear()} IdeaForge AI. Built for Y-Combinator builders. All rights reserved.</p>
      </footer>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md rounded-2xl p-6 relative">
            <button 
              onClick={() => setShowSettings(false)}
              className="absolute top-4 right-4 p-1 hover:bg-zinc-800 rounded-lg text-zinc-400"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading font-bold text-lg mb-4 text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" /> Project Workspace Settings
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">OpenAI API Key (Optional)</label>
                <input 
                  type="password" 
                  placeholder="sk-..."
                  className="w-full input-field"
                />
                <p className="text-[10px] text-zinc-500 mt-1">If blank, IdeaForge runs semantic template generation engine.</p>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Active Workspace Context</label>
                <input 
                  type="text" 
                  value={activeWorkspace}
                  onChange={(e) => setActiveWorkspace(e.target.value)}
                  className="w-full input-field"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Collaborator Email</label>
                <div className="flex gap-2">
                  <input type="email" placeholder="teammate@company.com" className="flex-1 input-field" />
                  <button className="btn-primary text-xs py-2 px-3">Invite</button>
                </div>
              </div>

              <div className="border-t border-[rgba(255,255,255,0.08)] pt-4 flex justify-between items-center">
                <span className="text-xs text-zinc-500">Database Engine</span>
                <span className="bg-green-950/50 border border-green-800 text-green-400 px-2 py-0.5 rounded text-[10px] font-mono">SQLite (Active)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
