"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-20",
        align === "center" && "text-center",
        className
      )}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/[0.07] px-5 py-2 text-[13px] font-semibold tracking-wide text-primary uppercase mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "text-[2rem] sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.02em] text-foreground leading-[1.15]",
          align === "center" && "mx-auto",
          "max-w-2xl"
        )}
        style={{ fontFamily: "var(--font-display), serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-[17px] text-muted leading-relaxed max-w-xl",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
