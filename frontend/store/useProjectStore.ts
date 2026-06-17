import { create } from "zustand";

export interface Project {
  id: string;
  title: string;
  industry: string;
  idea: string;
  budget: string;
  timeline: string;
  language: string;
  businessModel: string;
  country: string;
  pmOutput: any;
  uxOutput: any;
  businessOutput: any;
  marketOutput: any;
  engOutput: any;
  mktOutput: any;
  vcOutput: any;
  createdAt: string;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  action: string;
  actor: string;
  createdAt: string;
}

interface ProjectState {
  projects: Project[];
  activeProject: Project | null;
  comments: Comment[];
  activities: Activity[];
  isGenerating: boolean;
  user: { name: string; email: string; loggedIn: boolean } | null;
  notifications: string[];
  
  // Actions
  login: (email: string) => void;
  logout: () => void;
  setProjects: (projects: Project[]) => void;
  setActiveProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  addComment: (comment: Comment) => void;
  addActivity: (activity: Activity) => void;
  setIsGenerating: (status: boolean) => void;
  addNotification: (msg: string) => void;
  clearNotifications: () => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  activeProject: null,
  comments: [],
  activities: [],
  isGenerating: false,
  user: { name: "Guest Entrepreneur", email: "guest@ideaforge.ai", loggedIn: true }, // Default login for smooth onboarding
  notifications: [
    "Welcome to IdeaForge AI! Start by generating a new startup blueprint.",
    "Pro Tip: You can export your generated blueprints directly to PDF or Markdown."
  ],

  login: (email) => set({ user: { name: email.split("@")[0], email, loggedIn: true } }),
  logout: () => set({ user: null, activeProject: null }),
  setProjects: (projects) => set({ projects }),
  setActiveProject: (project) => set({ 
    activeProject: project,
    comments: project ? [
      { id: "c1", text: "Let's review the PM requirements in this PRD", author: "Co-Founder Bot", createdAt: new Date(Date.now() - 3600000).toISOString() },
      { id: "c2", text: "Valuation target matches our budget constraints nicely.", author: "Sarah Jenkins", createdAt: new Date(Date.now() - 1800000).toISOString() }
    ] : [],
    activities: project ? [
      { id: "a1", action: "Generated full startup blueprint", actor: "IdeaForge Engine", createdAt: project.createdAt },
      { id: "a2", action: "Invited Sarah Jenkins to workspace", actor: "You", createdAt: new Date(Date.now() - 3600000).toISOString() }
    ] : []
  }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  deleteProject: (id) => set((state) => {
    const remaining = state.projects.filter((p) => p.id !== id);
    const nextActive = state.activeProject?.id === id ? (remaining[0] || null) : state.activeProject;
    return { projects: remaining, activeProject: nextActive };
  }),
  addComment: (comment) => set((state) => ({ comments: [...state.comments, comment] })),
  addActivity: (activity) => set((state) => ({ activities: [activity, ...state.activities] })),
  setIsGenerating: (status) => set({ isGenerating: status }),
  addNotification: (msg) => set((state) => ({ notifications: [msg, ...state.notifications] })),
  clearNotifications: () => set({ notifications: [] })
}));
