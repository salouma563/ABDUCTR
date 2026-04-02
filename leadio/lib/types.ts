export interface LeadSearchParams {
  name?: string;
  jobTitle?: string;
  company?: string;
  industry?: string;
  country?: string;
  city?: string;
  skills?: string;
  keywords?: string;
}

export interface LeadProfile {
  name: string;
  jobTitle: string;
  company: string;
  location: string;
  email?: string;
  phone?: string;
  bio?: string;
  skills: string[];
  experience: string[];
  education?: string;
  socialMedia: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    facebook?: string;
    instagram?: string;
    website?: string;
  };
  sources: { title: string; url: string }[];
  profileImage?: string;
  confidence: "high" | "medium" | "low";
}

export type ChatMessageType = "text" | "form" | "lead-card" | "searching" | "error";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  type: ChatMessageType;
  content: string;
  formData?: LeadSearchParams;
  leadData?: LeadProfile[];
  timestamp: Date;
}
