"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Message } from "./ChatUI";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in-up`}
    >
      <div
        className={`max-w-[85%] md:max-w-[70%] lg:max-w-[60%] ${
          isUser
            ? "bg-white text-primary rounded-[2px] px-6 py-4"
            : "bg-white/10 backdrop-blur-md border border-white/20 rounded-[2px] px-6 py-4 text-white"
        }`}
      >
        {/* Role label */}
        <span
          className={`block text-[10px] uppercase tracking-widest mb-2 ${
            isUser ? "text-primary/40" : "text-white/40"
          }`}
        >
          {isUser ? "You" : "Assistant"}
        </span>

        {/* Content */}
        {isUser ? (
          <p className="text-sm font-light leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        ) : (
          <div
            className={`prose prose-sm max-w-none font-light ${
              isUser ? "prose-chat" : "prose-assistant"
            }`}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Timestamp */}
        <span
          className={`block text-[9px] uppercase tracking-widest mt-3 ${
            isUser ? "text-primary/30" : "text-white/30"
          }`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}
