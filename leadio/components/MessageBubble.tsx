"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AlertCircle } from "lucide-react";
import type { ChatMessage } from "@/lib/types";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isError = message.type === "error";

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in-up`}
    >
      <div
        className={`max-w-[85%] md:max-w-[70%] lg:max-w-[60%] ${
          isUser
            ? "bg-white/90 backdrop-blur-sm text-primary rounded-lg px-6 py-4"
            : isError
              ? "bg-red-500/10 backdrop-blur-md border border-red-500/30 rounded-lg px-6 py-4 text-white"
              : "bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-4 text-white"
        }`}
      >
        <span
          className={`block text-[10px] uppercase tracking-widest mb-2 ${
            isUser ? "text-primary/40" : isError ? "text-red-300/60" : "text-white/40"
          }`}
        >
          {isUser ? "You" : isError ? "Error" : "Assistant"}
          {isError && <AlertCircle className="inline-block w-3 h-3 ml-1" />}
        </span>

        {isUser ? (
          <div className="text-sm font-light leading-relaxed">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="prose prose-sm max-w-none font-light prose-assistant">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}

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
