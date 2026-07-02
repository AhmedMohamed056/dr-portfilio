"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { FadeIn } from "@/components/ui/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/placeholder";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setCurrent((prev) =>
      dir === 1
        ? (prev + 1) % testimonials.length
        : (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      filter: "blur(8px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      filter: "blur(8px)",
    }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-28 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-card/60 to-background" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-primary/[0.02] blur-[120px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-accent/[0.02] blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <SectionHeading
            badge="Testimonials"
            title="What Our Clients Say"
            subtitle="Real stories from pet owners who trust us with their beloved companions."
          />
        </FadeIn>

        <FadeIn>
          <div className="relative max-w-4xl mx-auto">
            {/* Glass card */}
            <div className="relative rounded-[2rem] bg-white/80 backdrop-blur-2xl border border-white/60 shadow-2xl shadow-black/[0.03] p-8 sm:p-12 lg:p-16 min-h-[360px] flex items-center ring-1 ring-black/[0.03]">
              {/* Decorative quote */}
              <Quote className="absolute top-8 left-8 sm:top-10 sm:left-10 h-16 w-16 text-primary/[0.06]" />
              <Quote className="absolute bottom-8 right-8 sm:bottom-10 sm:right-10 h-16 w-16 text-primary/[0.06] rotate-180" />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full text-center relative z-10"
                >
                  {/* Stars */}
                  <div className="flex justify-center gap-1.5 mb-8">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 + 0.2, type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <Star className="h-5 w-5 fill-accent text-accent" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote text */}
                  <blockquote
                    className="text-lg sm:text-xl lg:text-[1.5rem] text-foreground leading-[1.6] font-medium mb-10 tracking-[-0.01em]"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center ring-1 ring-primary/10">
                      <span className="text-[13px] font-bold text-primary">{t.avatar}</span>
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-foreground text-[15px]">{t.name}</div>
                      <div className="text-[13px] text-muted">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-5 mt-10">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(-1)}
                className="h-11 w-11 rounded-full border border-border/80 bg-white flex items-center justify-center text-muted hover:text-primary hover:border-primary/25 transition-all shadow-sm hover:shadow-md"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > current ? 1 : -1);
                      setCurrent(i);
                    }}
                    className={`rounded-full transition-all duration-500 ${
                      i === current
                        ? "w-8 h-2.5 bg-gradient-to-r from-primary to-primary-light"
                        : "w-2.5 h-2.5 bg-primary/15 hover:bg-primary/30"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(1)}
                className="h-11 w-11 rounded-full border border-border/80 bg-white flex items-center justify-center text-muted hover:text-primary hover:border-primary/25 transition-all shadow-sm hover:shadow-md"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
