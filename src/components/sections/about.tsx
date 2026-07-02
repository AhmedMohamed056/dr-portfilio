"use client";

import { GraduationCap, Award, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { doctorInfo, education } from "@/data/placeholder";

export function AboutSection() {
  return (
    <section id="about" className="py-28 lg:py-40 relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <SectionHeading
            badge="About"
            title="Dedicated to Animal Wellness"
            subtitle="A journey of compassion, expertise, and unwavering commitment to veterinary excellence."
          />
        </FadeIn>

        {/* Bio Section */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-28">
          {/* Image */}
          <FadeIn direction="left">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/4 via-transparent to-secondary/4 blur-2xl" />
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary/[0.12] via-primary/[0.06] to-secondary/[0.04] ring-1 ring-black/[0.04] shadow-2xl shadow-primary/[0.06]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(6,95,70,0.08),transparent_60%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center mx-auto ring-1 ring-primary/10">
                      <svg className="h-12 w-12 text-primary/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <p className="text-sm text-primary/40 font-medium">Professional Portrait</p>
                  </div>
                </div>
              </div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 300, damping: 20 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl shadow-black/[0.04] ring-1 ring-black/[0.04]"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold tracking-[-0.02em] bg-gradient-to-br from-primary to-primary-light bg-clip-text text-transparent">15+</div>
                  <div className="text-[11px] text-muted font-semibold mt-1 tracking-wide uppercase">Years of<br />Experience</div>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          {/* Bio Text */}
          <FadeIn direction="right">
            <div className="space-y-7">
              <div>
                <h3
                  className="text-[1.75rem] lg:text-[2rem] font-bold text-foreground mb-2 tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {doctorInfo.name}
                </h3>
                <p className="text-primary font-semibold text-[15px]">{doctorInfo.title}</p>
              </div>

              {doctorInfo.bio.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-muted leading-[1.8] text-[15px]">
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap gap-2.5 pt-3">
                {["Small Animal Medicine", "Surgery", "Cardiology", "Emergency Care"].map(
                  (specialty) => (
                    <motion.span
                      key={specialty}
                      whileHover={{ scale: 1.05, y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="rounded-full bg-primary/[0.06] px-4 py-2 text-[13px] font-semibold text-primary ring-1 ring-primary/10 cursor-default"
                    >
                      {specialty}
                    </motion.span>
                  )
                )}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Education Timeline */}
        <FadeIn>
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/[0.07] px-5 py-2 text-[13px] font-semibold tracking-wide text-primary uppercase mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Credentials
            </span>
            <h3
              className="text-[1.75rem] lg:text-[2.25rem] font-bold tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Education & Training
            </h3>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-5" staggerDelay={0.15}>
          {education.map((edu, i) => {
            const icons = [GraduationCap, Briefcase, Award];
            const Icon = icons[i] || GraduationCap;

            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative rounded-2xl border border-border/60 bg-white p-7 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-primary/[0.04] hover:border-primary/20 h-full ring-1 ring-transparent hover:ring-primary/5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/[0.07] text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-bold text-primary tracking-widest uppercase">
                        {edu.year}
                      </span>
                      <h4 className="text-[17px] font-semibold text-foreground leading-snug tracking-[-0.01em]">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-medium text-secondary">
                        {edu.institution}
                      </p>
                      <p className="text-[13px] text-muted leading-relaxed">
                        {edu.description}
                      </p>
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
