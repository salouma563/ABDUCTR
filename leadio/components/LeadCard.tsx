"use client";

import {
  MapPin,
  Briefcase,
  Mail,
  Phone,
  Globe,
  ExternalLink,
  User,
  GraduationCap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { LeadProfile } from "@/lib/types";

interface LeadCardProps {
  lead: LeadProfile;
}

export function LeadCard({ lead }: LeadCardProps) {
  const confidenceColor = {
    high: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    medium: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    low: "bg-red-500/20 text-red-300 border-red-500/30",
  };

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
              {lead.profileImage ? (
                <img
                  src={lead.profileImage}
                  alt={lead.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-6 h-6 text-white/50" />
              )}
            </div>

            <div>
              <h3 className="text-lg font-serif tracking-tight">{lead.name}</h3>
              <div className="flex items-center gap-2 text-white/60 text-sm font-light">
                <Briefcase className="w-3 h-3" />
                <span>{lead.jobTitle}</span>
              </div>
              {lead.company && (
                <span className="text-white/50 text-xs">{lead.company}</span>
              )}
            </div>
          </div>

          <Badge
            className={`text-[10px] uppercase tracking-wider ${confidenceColor[lead.confidence]}`}
          >
            {lead.confidence} confidence
          </Badge>
        </div>
      </CardHeader>

      <Separator className="bg-white/10" />

      <CardContent className="pt-4 space-y-4">
        {/* Bio */}
        {lead.bio && (
          <p className="text-white/70 text-sm font-light leading-relaxed">
            {lead.bio}
          </p>
        )}

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lead.location && (
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{lead.location}</span>
            </div>
          )}
          {lead.email && (
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Mail className="w-3.5 h-3.5 flex-shrink-0" />
              <a
                href={`mailto:${lead.email}`}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                {lead.email}
              </a>
            </div>
          )}
          {lead.phone && (
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Phone className="w-3.5 h-3.5 flex-shrink-0" />
              <a
                href={`tel:${lead.phone}`}
                className="hover:text-white transition-colors"
              >
                {lead.phone}
              </a>
            </div>
          )}
          {lead.education && (
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <GraduationCap className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{lead.education}</span>
            </div>
          )}
        </div>

        {/* Skills */}
        {lead.skills.length > 0 && (
          <div>
            <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
              Skills & Expertise
            </span>
            <div className="flex flex-wrap gap-1.5">
              {lead.skills.map((skill, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className="text-white/70 border-white/20 text-xs font-light"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {lead.experience.length > 0 && (
          <div>
            <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
              Experience
            </span>
            <div className="space-y-1">
              {lead.experience.map((exp, i) => (
                <p key={i} className="text-white/60 text-sm font-light">
                  {exp}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Social Media */}
        {Object.values(lead.socialMedia).some(Boolean) && (
          <div>
            <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
              Social Profiles
            </span>
            <div className="flex flex-wrap gap-2">
              {lead.socialMedia.linkedin && (
                <a
                  href={lead.socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 rounded-md px-3 py-1.5 transition-all"
                >
                  LinkedIn
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {lead.socialMedia.twitter && (
                <a
                  href={lead.socialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 rounded-md px-3 py-1.5 transition-all"
                >
                  Twitter/X
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {lead.socialMedia.github && (
                <a
                  href={lead.socialMedia.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 rounded-md px-3 py-1.5 transition-all"
                >
                  GitHub
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {lead.socialMedia.facebook && (
                <a
                  href={lead.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 rounded-md px-3 py-1.5 transition-all"
                >
                  Facebook
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {lead.socialMedia.instagram && (
                <a
                  href={lead.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 rounded-md px-3 py-1.5 transition-all"
                >
                  Instagram
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {lead.socialMedia.website && (
                <a
                  href={lead.socialMedia.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 rounded-md px-3 py-1.5 transition-all"
                >
                  <Globe className="w-3 h-3" />
                  Website
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}

        {/* Sources */}
        {lead.sources.length > 0 && (
          <div>
            <Separator className="bg-white/10 mb-3" />
            <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
              Sources
            </span>
            <div className="space-y-1">
              {lead.sources.map((source, i) => (
                <a
                  key={i}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-white/50 hover:text-white/80 transition-colors"
                >
                  <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{source.title || source.url}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
