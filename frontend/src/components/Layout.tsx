import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { type ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#F4F6FA] font-sans antialiased text-[#1E293B]">
      {/* Sidebar - Positioned firmly over the layout canvas */}
      <aside className="hidden md:block border-r border-slate-200/60 bg-white min-h-screen">
        <Sidebar />
      </aside>

      {/* Main View Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar />

        {/* Core Page View Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto w-full transition-all duration-500 ease-out transform animate-in fade-in slide-in-from-bottom-3">
            {/* 
              Children container handles layout injection freely.
              Individual inner pages control their own white Soft UI dashboard card components 
              to match the modular layout from your reference palette image.
            */}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
