"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ModelSelector } from "./ModelSelector";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function ChatUI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState("llama3.2");
  const [ollamaUrl, setOllamaUrl] = useState(
    process.env.NEXT_PUBLIC_OLLAMA_URL || "http://localhost:11434"
  );
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 160) + "px";
    }
  }, [input]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          ollamaUrl,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Request failed with status ${response.status}`
        );
      }

      // Stream the response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (reader) {
        let done = false;
        while (!done) {
          const { value, done: readerDone } = await reader.read();
          done = readerDone;
          if (value) {
            const chunk = decoder.decode(value, { stream: true });
            // Parse streaming JSON lines from Ollama
            const lines = chunk.split("\n").filter((l) => l.trim());
            for (const line of lines) {
              try {
                const data = JSON.parse(line);
                if (data.message?.content) {
                  assistantMessage.content += data.message.content;
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === assistantMessage.id
                        ? { ...m, content: assistantMessage.content }
                        : m
                    )
                  );
                }
              } catch {
                // Skip malformed JSON chunks
              }
            }
          }
        }
      }
    } catch (error) {
      const errorContent =
        error instanceof Error ? error.message : "An unexpected error occurred";

      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `**Connection Error**\n\nCould not reach the Ollama server. Make sure Ollama is running:\n\n\`\`\`bash\n# Start with Docker\ndocker compose up -d\n\n# Or run locally\nollama serve\n\`\`\`\n\n_Error: ${errorContent}_`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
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

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 px-4 md:px-8 lg:px-12 pb-6">
      {/* Controls Bar */}
      <div className="flex items-center gap-4 mb-4">
        <ModelSelector
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          ollamaUrl={ollamaUrl}
        />

        <button
          onClick={() => setShowSettings(!showSettings)}
          className="text-[10px] uppercase tracking-widest text-white/50 hover:text-white/80 transition-colors duration-300 px-3 py-2"
          title="Settings"
        >
          Settings
        </button>

        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="text-[10px] uppercase tracking-widest text-white/50 hover:text-white/80 transition-colors duration-300 px-3 py-2 ml-auto"
          >
            Clear Chat
          </button>
        )}
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="mb-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-[2px] p-4 animate-fade-in-up">
          <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-2">
            Ollama Server URL
          </label>
          <input
            type="text"
            value={ollamaUrl}
            onChange={(e) => setOllamaUrl(e.target.value)}
            className="w-full md:w-96 bg-white/5 border border-white/20 rounded-[2px] px-4 py-2 text-white text-sm font-light focus:outline-none focus:border-white/40 transition-colors"
            placeholder="http://localhost:11434"
          />
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-4 pb-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center animate-fade-in-up">
              <h2 className="text-3xl md:text-5xl lg:text-6xl text-white font-serif tracking-tight leading-[1.1] mb-4">
                How can I help?
              </h2>
              <p className="text-white/60 text-sm font-sans font-light max-w-md mx-auto">
                Start a conversation with any Ollama model. Ask anything you
                want -- code, writing, analysis, or just chat.
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading &&
          messages[messages.length - 1]?.role !== "assistant" && (
            <TypingIndicator />
          )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-auto pt-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2px] px-6 py-4 flex items-end gap-4 max-w-5xl mx-auto w-full">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            rows={1}
            className="flex-1 bg-transparent text-white text-sm font-light placeholder:text-white/40 focus:outline-none resize-none min-h-[24px] max-h-[160px]"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="text-[10px] uppercase tracking-widest bg-white text-primary px-6 py-3 rounded-[2px] font-medium hover:bg-primary hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-primary whitespace-nowrap"
          >
            {isLoading ? "Thinking..." : "Send"}
          </button>
        </div>
        <p className="text-center text-white/30 text-[10px] uppercase tracking-widest mt-3">
          Powered by Ollama &middot; {selectedModel}
        </p>
      </div>
    </div>
  );
}
