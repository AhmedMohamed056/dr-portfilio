"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/data/placeholder";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterXIcon,
  LinkedinIcon,
} from "@/components/ui/social-icons";
import type { LucideIcon } from "lucide-react";

const contactCards: { icon: LucideIcon; label: string; value: string; subtext?: string }[] = [
  { icon: MapPin, label: "Visit Us", value: contactInfo.address },
  { icon: Phone, label: "Call Us", value: contactInfo.phone, subtext: "Mon-Fri, 8am-6pm" },
  { icon: Mail, label: "Email Us", value: contactInfo.email, subtext: "We reply within 24 hours" },
  { icon: Clock, label: "Working Hours", value: "Mon-Fri: 8AM-6PM", subtext: "Sat: 9AM-4PM" },
];

const socialIcons = [
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: TwitterXIcon, label: "Twitter" },
  { Icon: LinkedinIcon, label: "LinkedIn" },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-28 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-primary/[0.02] to-transparent" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <SectionHeading
            badge="Contact"
            title="Get in Touch"
            subtitle="Have questions or need to schedule an appointment? We're here to help."
          />
        </FadeIn>

        {/* Contact cards */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20" staggerDelay={0.08}>
          {contactCards.map((card) => (
            <StaggerItem key={card.label}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group rounded-2xl border border-border/60 bg-white p-7 shadow-sm text-center transition-all duration-500 hover:shadow-xl hover:shadow-primary/[0.04] hover:border-primary/15 ring-1 ring-transparent hover:ring-primary/5"
              >
                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-primary/[0.06] text-primary transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-primary-light group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25 group-hover:scale-110 mb-5">
                  <card.icon className="h-5 w-5" />
                </div>
                <h4 className="font-semibold text-foreground mb-1.5 text-[15px]">{card.label}</h4>
                <p className="text-[13px] text-muted leading-relaxed">{card.value}</p>
                {card.subtext && (
                  <p className="text-[11px] text-muted/60 mt-1.5 font-medium">{card.subtext}</p>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Main contact grid */}
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Contact form */}
          <FadeIn direction="left" className="lg:col-span-3">
            <div className="rounded-[2rem] bg-white border border-border/60 shadow-xl shadow-black/[0.03] p-8 sm:p-10 ring-1 ring-black/[0.02]">
              <div className="mb-8">
                <h3
                  className="text-[1.5rem] font-bold tracking-[-0.02em] mb-2"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  Send a Message
                </h3>
                <p className="text-[14px] text-muted">Fill in the form and we&apos;ll get back to you shortly.</p>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-foreground">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-border/80 bg-card/30 px-4 py-3.5 text-[14px] text-foreground placeholder:text-muted/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/25 hover:border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-foreground">Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-border/80 bg-card/30 px-4 py-3.5 text-[14px] text-foreground placeholder:text-muted/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/25 hover:border-border"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-foreground">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-xl border border-border/80 bg-card/30 px-4 py-3.5 text-[14px] text-foreground placeholder:text-muted/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/25 hover:border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-foreground">Pet Type</label>
                    <select className="w-full rounded-xl border border-border/80 bg-card/30 px-4 py-3.5 text-[14px] text-foreground transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/25 hover:border-border appearance-none cursor-pointer">
                      <option value="">Select pet type</option>
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="bird">Bird</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-foreground">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your pet and how we can help..."
                    className="w-full rounded-xl border border-border/80 bg-card/30 px-4 py-3.5 text-[14px] text-foreground placeholder:text-muted/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/25 hover:border-border resize-none"
                  />
                </div>

                <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Button size="lg" className="w-full gap-2.5">
                    <Send className="h-[18px] w-[18px]" />
                    Send Message
                  </Button>
                </motion.div>
              </form>
            </div>
          </FadeIn>

          {/* Sidebar */}
          <FadeIn direction="right" className="lg:col-span-2 space-y-5">
            {/* Map placeholder */}
            <div className="rounded-[2rem] overflow-hidden border border-border/60 h-[280px] relative ring-1 ring-black/[0.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-card to-secondary/[0.04] flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="h-14 w-14 rounded-2xl bg-primary/[0.06] flex items-center justify-center mx-auto">
                    <MapPin className="h-6 w-6 text-primary/40" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-primary/50">Google Maps</p>
                    <p className="text-[11px] text-muted/60">Map integration placeholder</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="rounded-2xl bg-white border border-border/60 p-7 ring-1 ring-black/[0.02]">
              <h4 className="font-semibold text-foreground mb-4 text-[15px]">Follow Us</h4>
              <div className="flex gap-3">
                {socialIcons.map(({ Icon, label }) => (
                  <motion.a
                    key={label}
                    href="#"
                    whileHover={{ y: -4, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="h-11 w-11 rounded-xl bg-card flex items-center justify-center text-muted hover:text-primary hover:bg-primary/[0.07] transition-colors ring-1 ring-border/50 hover:ring-primary/15"
                    aria-label={label}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Emergency CTA */}
            <div className="rounded-[2rem] bg-gradient-to-br from-primary via-primary to-primary-dark p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.04] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/[0.04] rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative">
                <h4 className="text-xl font-bold mb-2 tracking-[-0.01em]">Emergency?</h4>
                <p className="text-white/70 text-[14px] mb-6 leading-relaxed">
                  For urgent care needs, call our emergency line immediately. Available 24/7.
                </p>
                <Button variant="accent" size="lg" className="w-full gap-2.5">
                  <Phone className="h-[18px] w-[18px]" />
                  Emergency Hotline
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
