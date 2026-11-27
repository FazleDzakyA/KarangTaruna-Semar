import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { MemberAssignment } from "@/types/database";

interface MemberCardProps {
  assignment: MemberAssignment;
  variant?: "featured" | "compact";
  className?: string;
}

export function MemberCard({
  assignment,
  variant = "featured",
  className,
}: MemberCardProps) {
  const member = assignment.member;
  const position = assignment.position;
  if (!member || !position) return null;

  const photo = member.photo_url || "/images/placeholders/avatar-semar.svg";

  return (
    <article
      className={cn(
        "group relative rounded-2xl bg-warm-white border border-gold/30 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(24,59,48,0.10)] hover:border-gold/60",
        className
      )}
    >
      {/* Top Joglo Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-forest via-gold to-forest" />

      <div className={cn("p-6", variant === "compact" && "p-5")}>
        <div className="flex items-start gap-4">
          <div className="relative h-18 w-18 sm:h-20 sm:w-20 shrink-0 rounded-xl overflow-hidden border border-gold/35 bg-forest">
            <Image
              src={photo}
              alt={member.full_name}
              fill
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] bg-forest/8 text-forest border border-forest/15 mb-2">
              {position.title}
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-forest leading-snug">
              {member.full_name}
            </h3>
            {assignment.department && (
              <p className="text-xs font-medium text-gold mt-0.5">
                {assignment.department.name}
              </p>
            )}
          </div>
        </div>

        <p className="mt-4 text-sm text-charcoal/80 leading-relaxed line-clamp-3">
          {member.bio}
        </p>

        <div className="mt-4 pt-3 border-t border-gold/20 flex items-center justify-between text-xs text-charcoal/60">
          <span>Periode {assignment.period}</span>
          {member.is_placeholder && (
            <span className="px-2 py-0.5 rounded bg-parchment text-charcoal/70 border border-gold/25">
              Placeholder
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
