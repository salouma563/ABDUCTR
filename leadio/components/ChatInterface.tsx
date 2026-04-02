"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Send } from "lucide-react";
import type { ChatMessage, LeadSearchParams } from "@/lib/types";
import { MessageBubble } from "./MessageBubble";
import { LeadSearchForm } from "./LeadSearchForm";
import { LeadCard } from "./LeadCard";

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 160) + "px";
    }
  }, [input]);

  const addMessage = (msg: Omit<ChatMessage, "id" | "timestamp">) => {
    const newMsg: ChatMessage = {
      ...msg,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMsg]);
    return newMsg;
  };

  const shouldShowForm = (text: string): boolean => {
    const triggers = [
      "find", "search", "look", "lead", "prospect", "contact",
      "who", "person", "people", "someone", "anyone",
      "developer", "engineer", "manager", "director", "ceo", "cto",
      "marketing", "sales", "designer", "analyst",
      "hire", "recruit", "outreach", "generate",
    ];
    const lower = text.toLowerCase();
    return triggers.some((t) => lower.includes(t));
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    addMessage({ role: "user", type: "text", content: userText });
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    // Check if user wants to find leads - show inline form
    if (shouldShowForm(userText)) {
      setTimeout(() => {
        addMessage({
          role: "assistant",
          type: "text",
          content:
            "I can help you find leads! Let me gather some details to find exactly who you are looking for. Please fill out the form below -- you can fill in as many or as few fields as you need.",
        });
        setTimeout(() => {
          addMessage({
            role: "assistant",
            type: "form",
            content: "lead-search-form",
          });
        }, 400);
      }, 300);
      return;
    }

    // Regular chat - send to AI
    setIsLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: userText }].map(
            (m) => ({ role: m.role, content: m.content })
          ),
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();
      addMessage({
        role: "assistant",
        type: "text",
        content: data.content || "I apologize, I could not process that request.",
      });
    } catch {
      addMessage({
        role: "assistant",
        type: "error",
        content:
          "Sorry, I encountered an error processing your request. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = async (params: LeadSearchParams) => {
    // Show the submitted parameters as a user message
    const paramLines = Object.entries(params)
      .filter(([, v]) => v)
      .map(([k, v]) => `**${k}**: ${v}`)
      .join("\n");

    addMessage({
      role: "user",
      type: "text",
      content: `Search for leads with:\n${paramLines}`,
      formData: params,
    });

    // Show searching status
    addMessage({
      role: "assistant",
      type: "searching",
      content: "Searching across multiple sources for your leads...",
    });

    setIsLoading(true);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ params }),
      });

      if (!response.ok) throw new Error("Search failed");

      const data = await response.json();

      // Remove the searching message
      setMessages((prev) => prev.filter((m) => m.type !== "searching"));

      if (data.leads && data.leads.length > 0) {
        addMessage({
          role: "assistant",
          type: "text",
          content: `I found **${data.leads.length} lead${data.leads.length > 1 ? "s" : ""}** matching your criteria. Here are the detailed profiles:`,
        });

        addMessage({
          role: "assistant",
          type: "lead-card",
          content: "lead-results",
          leadData: data.leads,
        });
      } else {
        addMessage({
          role: "assistant",
          type: "text",
          content:
            "I could not find exact matches for those criteria. Try broadening your search -- for example, use fewer filters or a wider geographic area. Would you like to try again?",
        });
        addMessage({
          role: "assistant",
          type: "form",
          content: "lead-search-form",
        });
      }
    } catch {
      setMessages((prev) => prev.filter((m) => m.type !== "searching"));
      addMessage({
        role: "assistant",
        type: "error",
        content:
          "There was an error searching for leads. Please check your connection and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 px-4 md:px-8 lg:px-12 pb-6">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-4 pb-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center animate-fade-in-up">
              <h2 className="text-3xl md:text-5xl lg:text-6xl text-white font-serif tracking-tight leading-[1.1] mb-4">
                Your Intelligent
                <br />
                Lead Generation Partner
              </h2>
              <p className="text-white/60 text-sm font-sans font-light max-w-lg mx-auto mb-8">
                AI-powered lead discovery that finds anyone, anywhere. Tell me
                who you are looking for -- a role, industry, location, or
                specific person -- and I will find them.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Find me a CTO in Berlin",
                  "Search for marketing leads in NYC",
                  "Look for React developers in Canada",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInput(suggestion);
                      textareaRef.current?.focus();
                    }}
                    className="text-xs text-white/40 hover:text-white/70 border border-white/20 hover:border-white/40 rounded-full px-4 py-2 transition-all duration-300"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {messages.map((message) => {
          if (message.type === "form") {
            return (
              <div key={message.id} className="flex justify-start animate-fade-in-up">
                <div className="w-full max-w-[95%] md:max-w-[80%] lg:max-w-[65%]">
                  <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 ml-1">
                    Assistant -- Inline Form
                  </span>
                  <LeadSearchForm onSubmit={handleFormSubmit} disabled={isLoading} />
                </div>
              </div>
            );
          }

          if (message.type === "lead-card" && message.leadData) {
            return (
              <div key={message.id} className="flex justify-start animate-fade-in-up">
                <div className="w-full max-w-[95%] md:max-w-[85%] lg:max-w-[75%] space-y-3">
                  <span className="block text-[10px] uppercase tracking-widest text-white/40 ml-1">
                    Lead Results
                  </span>
                  {message.leadData.map((lead, idx) => (
                    <LeadCard key={idx} lead={lead} />
                  ))}
                </div>
              </div>
            );
          }

          if (message.type === "searching") {
            return (
              <div key={message.id} className="flex justify-start animate-fade-in-up">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-4">
                  <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                    Assistant
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/60" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/60" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/60" />
                    </div>
                    <span className="text-white/70 text-sm font-light">
                      {message.content}
                    </span>
                  </div>
                </div>
              </div>
            );
          }

          return <MessageBubble key={message.id} message={message} />;
        })}

        {isLoading && messages[messages.length - 1]?.type !== "searching" && (
          <div className="flex justify-start animate-fade-in-up">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-4">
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
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="mt-auto pt-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 flex items-end gap-4 max-w-4xl mx-auto w-full">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about the platform..."
            rows={1}
            className="flex-1 bg-transparent text-white text-sm font-light placeholder:text-white/40 focus:outline-none resize-none min-h-[24px] max-h-[160px]"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="text-white/60 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed p-1"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
