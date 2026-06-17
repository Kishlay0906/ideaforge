import type { Metadata } from "next";
import "./globals.css";
import LayoutClient from "./layout-client";

export const metadata: Metadata = {
  title: "IdeaForge AI | Transform Startup Ideas into Blueprints",
  description: "Generate investor-ready PRDs, competitor SWOTs, financial unit economics, architecture designs, and launch plans with multi-agent AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#030303] text-[#f4f4f5] min-h-screen bg-dot-grid">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-0 w-full h-[600px] overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[-100px] left-[15%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute top-[-50px] right-[20%] w-[350px] h-[350px] bg-secondary/15 rounded-full blur-[100px] animate-pulse-slow"></div>
        </div>
        
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
