import { useState } from "react";
import api from "../api/axios";

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!message.trim() || loading) return;

    setLoading(true);
    try {
      const response = await api.post("/manager/chat", { message });
      setReply(response.data.reply);
    } catch (error) {
      setReply(
        "An operational error occurred while connecting to the AI node.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Pop-up Window Matrix */}
      {isOpen && (
        <div className="mb-4 w-[380px] max-w-[calc(100vw-2rem)] rounded-[2rem] border border-slate-200/60 bg-white p-5 shadow-[0_20px_50px_rgba(24,28,47,0.12)] animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header Bar Area */}
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <img
                src="https://images.stockcake.com/public/d/f/c/dfc15fba-7b55-45e9-9156-f24527370000/pastel-anime-portrait-stockcake.jpg"
                alt="Tara Avatar"
                className="h-7 w-7 rounded-full object-cover ring-2 ring-purple-100"
              />
              <div className="flex flex-col">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Tara
                </h2>
                <span className="text-[10px] font-medium text-purple-500 -mt-0.5">
                  AI Copilot
                </span>
              </div>
            </div>

            {/* Smooth Close Control Icon Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-600"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Interactive Workspace Area Layer */}
          <div className="relative rounded-2xl border border-slate-200 bg-slate-50/30 p-1 focus-within:border-purple-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-purple-500/5 transition-all duration-200">
            <textarea
              className="w-full min-h-[90px] max-h-[180px] resize-none border-0 bg-transparent p-3 text-sm font-medium text-[#1E293B] placeholder-slate-400 focus:outline-none focus:ring-0"
              placeholder="Ask about team compliance patterns, pipeline delays, or system data insights..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
            />

            {/* Input Action Panel Tray */}
            <div className="flex justify-end p-2 border-t border-slate-100/80 bg-white rounded-xl">
              <button
                onClick={send}
                disabled={loading || !message.trim()}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] px-4 py-2 text-xs font-bold text-white shadow-[0_4px_12px_rgba(124,58,237,0.15)] transition-all duration-200 hover:shadow-[0_6px_16px_rgba(124,58,237,0.25)] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-3.5 w-3.5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>Thinking...</span>
                  </>
                ) : (
                  <span>Ask Tara</span>
                )}
              </button>
            </div>
          </div>

          {/* Dedicated Response Panel Matrix */}
          {reply && (
            <div className="mt-4 max-h-[200px] overflow-y-auto rounded-2xl border border-purple-100/70 bg-purple-50/30 p-4 shadow-[0_4px_20px_rgba(124,58,237,0.005)] animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#7C3AED]">
                Tara's Insight
              </div>
              <p className="text-sm font-medium text-slate-600 leading-relaxed whitespace-pre-wrap">
                {reply}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Main Floating Trigger Button Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 items-center gap-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6366F1] pl-3 pr-5 text-white shadow-[0_10px_30px_rgba(124,58,237,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <img
          src="https://images.stockcake.com/public/d/f/c/dfc15fba-7b55-45e9-9156-f24527370000/pastel-anime-portrait-stockcake.jpg"
          alt="Tara Avatar Launcher"
          className="h-9 w-9 rounded-full object-cover border-2 border-white/20"
        />
        <span className="text-xs font-bold uppercase tracking-wider">
          {isOpen ? "Close Assistant" : "Chat with Tara"}
        </span>
      </button>
    </div>
  );
}
