"use client";

import { motion } from "framer-motion";
import { Clock, Users, HeartPulse, Siren } from "lucide-react";
import { FadeIn } from "@/components/ui/animations";
import { useInView } from "@/hooks/useInView";
import { useCounter } from "@/hooks/useCounter";
import { achievements } from "@/data/placeholder";
import type { LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [Clock, Users, HeartPulse, Siren];
const gradients = [
  "from-primary/10 to-primary/5",
  "from-secondary/10 to-secondary/5",
  "from-accent/10 to-accent/5",
  "from-primary/10 to-secondary/5",
];

function StatCard({
  value,
  label,
  icon: Icon,
  index,
  active,
  gradient,
}: {
  value: number;
  label: string;
  icon: LucideIcon;
  index: number;
  active: boolean;
  gradient: string;
}) {
  const count = useCounter(value, 2500, 0, active);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative text-center"
      >
        <div className="relative rounded-2xl bg-white border border-border/60 p-8 lg:p-10 transition-all duration-500 hover:shadow-xl hover:shadow-primary/[0.04] ring-1 ring-transparent hover:ring-primary/5">
          <div className="flex justify-center mb-5">
            <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-primary transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/15`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>

          <div className="text-4xl lg:text-[2.75rem] font-bold text-foreground mb-1.5 tracking-[-0.03em] tabular-nums">
            {count.toLocaleString()}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">+</span>
          </div>

          <div className="text-[13px] text-muted font-medium tracking-wide">{label}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function StatsSection() {
  const [ref, inView] = useInView(0.2);

  return (
    <section className="py-28 lg:py-40 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/[0.015] to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.02] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/[0.07] px-5 py-2 text-[13px] font-semibold tracking-wide text-primary uppercase mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Our Impact
            </span>
            <h2
              className="text-[2rem] sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.02em] leading-[1.15]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Numbers That Speak
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {achievements.map((stat, i) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={icons[i]}
              index={i}
              active={inView}
              gradient={gradients[i]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
