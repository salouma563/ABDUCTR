"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { LeadSearchParams } from "@/lib/types";

interface LeadSearchFormProps {
  onSubmit: (params: LeadSearchParams) => void;
  disabled?: boolean;
}

export function LeadSearchForm({ onSubmit, disabled }: LeadSearchFormProps) {
  const [formData, setFormData] = useState<LeadSearchParams>({
    name: "",
    jobTitle: "",
    company: "",
    industry: "",
    country: "",
    city: "",
    skills: "",
    keywords: "",
  });

  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Who are you looking for?",
      fields: [
        { key: "name", label: "Full Name", placeholder: "e.g. John Smith (optional)" },
        { key: "jobTitle", label: "Job Title / Role", placeholder: "e.g. CTO, Marketing Manager, Software Engineer" },
      ],
    },
    {
      title: "Where do they work?",
      fields: [
        { key: "company", label: "Company", placeholder: "e.g. Google, any startup (optional)" },
        { key: "industry", label: "Industry / Domain", placeholder: "e.g. SaaS, Healthcare, FinTech" },
      ],
    },
    {
      title: "Location and specifics",
      fields: [
        { key: "country", label: "Country", placeholder: "e.g. United States, Germany, Canada" },
        { key: "city", label: "City", placeholder: "e.g. San Francisco, Berlin (optional)" },
      ],
    },
    {
      title: "Additional details",
      fields: [
        { key: "skills", label: "Skills / Technologies", placeholder: "e.g. React, Python, Machine Learning" },
        { key: "keywords", label: "Additional Keywords", placeholder: "e.g. open source, speaker, author" },
      ],
    },
  ];

  const currentStep = steps[step];

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    const filledParams = Object.fromEntries(
      Object.entries(formData).filter(([, v]) => v && v.trim())
    ) as LeadSearchParams;
    onSubmit(filledParams);
  };

  const hasAnyData = Object.values(formData).some((v) => v && v.trim());

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-3">
        <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">
          Lead Search -- Step {step + 1} of {steps.length}
        </span>
        <h3 className="text-white text-base font-serif">{currentStep.title}</h3>
      </div>

      {/* Progress */}
      <div className="px-6 pb-3">
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${
                i <= step ? "bg-white/60" : "bg-white/15"
              }`}
            />
          ))}
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Fields */}
      <div className="px-6 py-4 space-y-4">
        {currentStep.fields.map((field) => (
          <div key={field.key} className="space-y-2">
            <Label className="text-white/70 text-xs uppercase tracking-wider">
              {field.label}
            </Label>
            <Input
              value={(formData as Record<string, string>)[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              disabled={disabled}
              className="bg-white/5 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-white/30"
            />
          </div>
        ))}
      </div>

      <Separator className="bg-white/10" />

      {/* Actions */}
      <div className="px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex gap-2">
          {step > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              disabled={disabled}
              className="text-white/60 hover:text-white hover:bg-white/10 text-xs uppercase tracking-wider"
            >
              Back
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          {step < steps.length - 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNext}
              disabled={disabled}
              className="text-white/60 hover:text-white hover:bg-white/10 text-xs uppercase tracking-wider"
            >
              Next
            </Button>
          )}

          {hasAnyData && (
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={disabled}
              className="bg-white text-primary hover:bg-white/90 text-xs uppercase tracking-wider gap-2"
            >
              <Search className="w-3 h-3" />
              Search Leads
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
