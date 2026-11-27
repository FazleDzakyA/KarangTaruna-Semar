import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DepartmentIcon } from "@/components/heritage/DepartmentIcon";
import type { Department } from "@/types/database";

interface DivisionCardProps {
  department: Department;
  index?: number;
}

export function DivisionCard({ department, index }: DivisionCardProps) {
  return (
    <article className="group relative h-full flex flex-col justify-between rounded-2xl bg-warm-white border border-gold/30 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_rgba(24,59,48,0.10)]">
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="h-12 w-12 rounded-xl bg-forest text-gold flex items-center justify-center border border-gold/30 group-hover:bg-deep-forest transition-colors">
            <DepartmentIcon name={department.icon_name} className="h-5 w-5" />
          </div>
          {typeof index === "number" && (
            <span className="font-serif text-2xl font-bold text-gold/45">
              0{index + 1}
            </span>
          )}
        </div>

        <h3 className="font-serif text-xl font-semibold text-forest mb-2.5 group-hover:text-deep-forest transition-colors">
          {department.name}
        </h3>

        <p className="text-sm text-charcoal/80 leading-relaxed">
          {department.short_description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-gold/20">
        <Link
          href={`/bidang/${department.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest group-hover:text-gold transition-colors"
        >
          <span>Lihat Detail Bidang</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
