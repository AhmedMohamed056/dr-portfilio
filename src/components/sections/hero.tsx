"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Calendar, Phone, Star, Shield, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal, MagneticButton, FloatingElement } from "@/components/ui/animations";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useMounted } from "@/hooks/useMounted";
import { doctorInfo } from "@/data/placeholder";
import { useRef } from "react";

export function HeroSection() {
  const { parallax } = useMousePosition();
  const mounted = useMounted();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  const p = (m: number) => parallax(m * 0.015);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Layered background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-primary/[0.04] blur-[100px] animate-pulse-soft" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/[0.04] blur-[100px] animate-pulse-soft [animation-delay:2s]" />
        <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full bg-accent/[0.02] blur-[80px] animate-pulse-soft [animation-delay:4s]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      {/* Floating decorative elements */}
      <FloatingElement amplitude={12} duration={7} delay={0} className="absolute top-[18%] right-[12%] hidden lg:block">
        <motion.div style={mounted ? { x: p(2.5).x, y: p(2.5).y } : undefined} className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 rotate-12 backdrop-blur-sm border border-primary/10" />
      </FloatingElement>
      <FloatingElement amplitude={10} duration={8} delay={1} className="absolute bottom-[22%] left-[7%] hidden lg:block">
        <motion.div style={mounted ? { x: p(-2).x, y: p(-2).y } : undefined} className="w-14 h-14 rounded-full bg-gradient-to-br from-secondary/10 to-secondary/5 backdrop-blur-sm border border-secondary/10" />
      </FloatingElement>
      <FloatingElement amplitude={8} duration={9} delay={2} className="absolute top-[35%] left-[18%] hidden lg:block">
        <motion.div style={mounted ? { x: p(1.5).x, y: p(1.5).y } : undefined} className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 -rotate-12 backdrop-blur-sm border border-accent/10" />
      </FloatingElement>
      <FloatingElement amplitude={14} duration={6} delay={3} className="absolute bottom-[35%] right-[8%] hidden lg:block">
        <motion.div style={mounted ? { x: p(3).x, y: p(3).y } : undefined} className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/8 to-transparent rotate-45 backdrop-blur-sm border border-primary/8" />
      </FloatingElement>

      <motion.div style={{ opacity, y: contentY, scale }} className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="space-y-10 text-center lg:text-left pt-24 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full bg-primary/[0.06] px-5 py-2 text-[13px] font-semibold text-primary ring-1 ring-primary/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Available for Appointments
              </span>
            </motion.div>

            <h1
              className="text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] xl:text-[4.5rem] font-bold tracking-[-0.03em] leading-[1.08]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              <TextReveal text={doctorInfo.tagline} delay={0.3} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-[17px] text-muted max-w-lg mx-auto lg:mx-0 leading-[1.7]"
            >
              {doctorInfo.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <MagneticButton>
                <Button size="lg" className="gap-2.5 w-full sm:w-auto">
                  <Calendar className="h-[18px] w-[18px]" />
                  Book Appointment
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button variant="secondary" size="lg" className="gap-2.5 w-full sm:w-auto">
                  <Phone className="h-[18px] w-[18px]" />
                  Call Now
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-6 lg:gap-8 justify-center lg:justify-start pt-2"
            >
              {[
                { value: "15+", label: "Years", sublabel: "Experience" },
                { value: "5K+", label: "Happy", sublabel: "Clients" },
                { value: "12K+", label: "Successful", sublabel: "Treatments" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-3">
                  {i > 0 && <div className="h-8 w-px bg-border hidden sm:block" />}
                  <div className={i > 0 ? "pl-3 hidden sm:block sm:pl-0" : ""}>
                    <div className="text-2xl font-bold tracking-[-0.02em] text-foreground">{stat.value}</div>
                    <div className="text-[11px] text-muted font-medium tracking-wide uppercase leading-tight">{stat.sublabel}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Image area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Ambient glow */}
              <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-primary/8 via-secondary/4 to-accent/6 blur-3xl animate-pulse-soft" />

              {/* Main image container */}
              <motion.div
                style={mounted ? { x: p(0.3).x, y: p(0.3).y } : undefined}
                className="relative aspect-[3/4] max-w-[420px] mx-auto rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary/[0.15] via-primary/[0.08] to-secondary/[0.05] shadow-2xl shadow-primary/10 ring-1 ring-white/50"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(6,95,70,0.1),transparent_60%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-28 h-28 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center mx-auto ring-1 ring-primary/10">
                      <svg className="h-14 w-14 text-primary/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <p className="text-sm text-primary/50 font-medium">Professional Portrait</p>
                    <p className="text-xs text-primary/30">Replace with doctor&apos;s photo</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating credential cards */}
              <FloatingElement amplitude={8} duration={5} delay={0.5}>
                <motion.div
                  style={mounted ? { x: p(-0.5).x, y: p(-0.5).y } : undefined}
                  className="absolute -left-12 top-[22%] bg-white/90 backdrop-blur-xl rounded-2xl px-5 py-4 shadow-xl shadow-black/[0.04] ring-1 ring-black/[0.04]"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/[0.08] flex items-center justify-center">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-foreground">Board Certified</div>
                      <div className="text-[11px] text-muted">ACVIM Diplomate</div>
                    </div>
                  </div>
                </motion.div>
              </FloatingElement>

              <FloatingElement amplitude={10} duration={6} delay={1.5}>
                <motion.div
                  style={mounted ? { x: p(0.5).x, y: p(0.5).y } : undefined}
                  className="absolute -right-10 bottom-[22%] bg-white/90 backdrop-blur-xl rounded-2xl px-5 py-4 shadow-xl shadow-black/[0.04] ring-1 ring-black/[0.04]"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-accent/[0.08] flex items-center justify-center">
                      <Star className="h-5 w-5 text-accent fill-accent" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-foreground">5.0 Rating</div>
                      <div className="text-[11px] text-muted">500+ Reviews</div>
                    </div>
                  </div>
                </motion.div>
              </FloatingElement>

              <FloatingElement amplitude={6} duration={7} delay={2.5}>
                <motion.div
                  style={mounted ? { x: p(-0.3).x, y: p(0.3).y } : undefined}
                  className="absolute -left-4 bottom-[10%] bg-white/90 backdrop-blur-xl rounded-2xl px-5 py-4 shadow-xl shadow-black/[0.04] ring-1 ring-black/[0.04]"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-secondary/[0.08] flex items-center justify-center">
                      <Award className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-foreground">Award Winner</div>
                      <div className="text-[11px] text-muted">Best Vet 2024</div>
                    </div>
                  </div>
                </motion.div>
              </FloatingElement>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] text-muted/60 font-semibold tracking-[0.2em] uppercase">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-muted/20 flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-muted/40"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
