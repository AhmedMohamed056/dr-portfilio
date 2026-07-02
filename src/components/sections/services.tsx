"use client";

import {
  Stethoscope,
  Heart,
  Bone,
  Microscope,
  Shield,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/placeholder";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Heart,
  Bone,
  Microscope,
  Shield,
  Sparkles,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-28 lg:py-40 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-card/80 via-card/40 to-background" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-[20%] w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-[100px]" />
        <div className="absolute bottom-0 right-[20%] w-[500px] h-[500px] rounded-full bg-secondary/[0.02] blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <SectionHeading
            badge="Services"
            title="Comprehensive Veterinary Care"
            subtitle="From routine wellness to complex procedures — the highest standards of veterinary medicine."
          />
        </FadeIn>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          staggerDelay={0.08}
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Stethoscope;

            return (
              <StaggerItem key={service.title}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full"
                >
                  <div className="relative rounded-2xl border border-border/60 bg-white p-8 transition-all duration-500 hover:shadow-xl hover:shadow-primary/[0.05] hover:border-primary/15 h-full ring-1 ring-transparent hover:ring-primary/5">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative space-y-5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/[0.06] text-primary transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-primary-light group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25 group-hover:scale-110 group-hover:rotate-3">
                        <Icon className="h-6 w-6" />
                      </div>

                      <h3 className="text-lg font-semibold text-foreground tracking-[-0.01em]">
                        {service.title}
                      </h3>

                      <p className="text-muted leading-relaxed text-[14px]">
                        {service.description}
                      </p>

                      <div className="flex items-center gap-2 text-primary text-[13px] font-semibold opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0 pt-1">
                        Learn more
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
