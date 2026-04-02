"use client";

export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in-up">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2px] px-6 py-4">
        <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
          Assistant
        </span>
        <div className="flex items-center gap-1.5">
          <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/60" />
          <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/60" />
          <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/60" />
        </div>
      </div>
    </div>
  );
}
