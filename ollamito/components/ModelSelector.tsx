"use client";

import { useState, useEffect, useRef } from "react";

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
  ollamaUrl: string;
}

interface OllamaModel {
  name: string;
  size: number;
  modified_at: string;
}

export function ModelSelector({
  selectedModel,
  onModelChange,
  ollamaUrl,
}: ModelSelectorProps) {
  const [models, setModels] = useState<OllamaModel[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch available models
  useEffect(() => {
    const fetchModels = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/models", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ollamaUrl }),
        });

        if (!response.ok) throw new Error("Failed to fetch models");

        const data = await response.json();
        setModels(data.models || []);

        // Auto-select first model if current selection is not available
        if (
          data.models?.length > 0 &&
          !data.models.find((m: OllamaModel) => m.name === selectedModel)
        ) {
          onModelChange(data.models[0].name);
        }
      } catch {
        setError("Cannot reach Ollama");
        // Provide fallback models for when Ollama is offline
        setModels([
          { name: "llama3.2", size: 0, modified_at: "" },
          { name: "llama3.1", size: 0, modified_at: "" },
          { name: "mistral", size: 0, modified_at: "" },
          { name: "codellama", size: 0, modified_at: "" },
          { name: "phi3", size: 0, modified_at: "" },
          { name: "gemma2", size: 0, modified_at: "" },
          { name: "qwen2.5", size: 0, modified_at: "" },
          { name: "deepseek-r1", size: 0, modified_at: "" },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchModels();
  }, [ollamaUrl, selectedModel, onModelChange]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatSize = (bytes: number) => {
    if (!bytes) return "";
    const gb = bytes / (1024 * 1024 * 1024);
    if (gb >= 1) return `${gb.toFixed(1)} GB`;
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(0)} MB`;
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-[2px] px-4 py-2 hover:border-white/40 transition-colors duration-300"
      >
        <div className="text-left">
          <span className="block text-white/50 text-[10px] uppercase tracking-widest">
            Model
          </span>
          <span className="block text-white text-sm font-light">
            {isLoading ? "Loading..." : selectedModel}
          </span>
        </div>
        <svg
          className={`w-3 h-3 text-white/50 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-64 bg-warm-900/95 backdrop-blur-md border border-white/20 rounded-[2px] shadow-2xl z-50 animate-fade-in-up overflow-hidden">
          {error && (
            <div className="px-4 py-2 border-b border-white/10">
              <span className="text-amber-400/80 text-[10px] uppercase tracking-widest">
                {error} -- showing defaults
              </span>
            </div>
          )}

          <div className="max-h-64 overflow-y-auto">
            {models.map((model) => (
              <button
                key={model.name}
                onClick={() => {
                  onModelChange(model.name);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 flex items-center justify-between hover:bg-white/10 transition-colors duration-200 ${
                  model.name === selectedModel ? "bg-white/5" : ""
                }`}
              >
                <div>
                  <span className="text-white text-sm font-light block">
                    {model.name}
                  </span>
                  {model.size > 0 && (
                    <span className="text-white/40 text-[10px] uppercase tracking-widest">
                      {formatSize(model.size)}
                    </span>
                  )}
                </div>
                {model.name === selectedModel && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
