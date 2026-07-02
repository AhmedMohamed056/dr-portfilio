"use client";

import { PawPrint, Heart, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { navLinks } from "@/data/placeholder";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterXIcon,
  LinkedinIcon,
} from "@/components/ui/social-icons";

const socialIcons = [
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: TwitterXIcon, label: "Twitter" },
  { Icon: LinkedinIcon, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#0c1220] text-white/80 overflow-hidden">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/[0.03] rounded-full blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 relative">
        {/* Main grid */}
        <div className="py-20 grid md:grid-cols-12 gap-12 lg:gap-16">
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/25">
                <PawPrint className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[17px] font-bold text-white tracking-[-0.02em]">
                  Dr. Mitchell
                </span>
                <span className="text-[10px] font-medium text-white/30 tracking-widest uppercase">
                  Veterinary Medicine
                </span>
              </div>
            </a>
            <p className="text-[14px] text-white/40 leading-relaxed max-w-sm">
              Providing exceptional veterinary care with compassion and expertise.
              Your pet&apos;s health and happiness is our top priority.
            </p>
            <div className="flex gap-3 pt-2">
              {socialIcons.map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="h-10 w-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-white/40 hover:text-primary hover:bg-white/[0.1] transition-all ring-1 ring-white/[0.06] hover:ring-primary/20"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-bold text-white/60 uppercase tracking-[0.15em] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/40 hover:text-primary transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-bold text-white/60 uppercase tracking-[0.15em] mb-5">
              Clinic Hours
            </h4>
            <div className="space-y-3">
              {[
                { day: "Monday — Friday", time: "8:00 AM — 6:00 PM" },
                { day: "Saturday", time: "9:00 AM — 4:00 PM" },
                { day: "Sunday", time: "Emergency Only" },
              ].map((item) => (
                <div key={item.day} className="flex items-center justify-between text-[13px]">
                  <span className="text-white/40">{item.day}</span>
                  <span className="text-white/60 font-medium">{item.time}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.06]">
              <h4 className="text-[11px] font-bold text-white/60 uppercase tracking-[0.15em] mb-3">
                Emergency Line
              </h4>
              <a href="tel:+15552345678" className="text-lg font-bold text-primary hover:text-primary-light transition-colors">
                +1 (555) 234-5678
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/30">
            &copy; 2026 Dr. Mitchell Veterinary Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-[12px] text-white/30 flex items-center gap-1.5">
              Made with <Heart className="h-3 w-3 text-red-400/80 fill-red-400/80" /> for pets everywhere
            </p>
            <motion.a
              href="#home"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="h-9 w-9 rounded-full bg-white/[0.05] flex items-center justify-center text-white/40 hover:text-primary hover:bg-white/[0.1] transition-all ring-1 ring-white/[0.06]"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
