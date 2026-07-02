"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryImages } from "@/data/placeholder";

export function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null);

  const navigate = useCallback((dir: 1 | -1) => {
    setSelected((prev) => {
      if (prev === null) return null;
      const idx = galleryImages.findIndex((img) => img.id === prev);
      const next = (idx + dir + galleryImages.length) % galleryImages.length;
      return galleryImages[next].id;
    });
  }, []);

  return (
    <section id="gallery" className="py-28 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-card/50 via-background to-background" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <SectionHeading
            badge="Gallery"
            title="Moments of Care"
            subtitle="A glimpse into our practice — compassion, expertise, and genuine love for every patient."
          />
        </FadeIn>

        <StaggerContainer className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>div]:mb-4">
          {galleryImages.map((img) => (
            <StaggerItem key={img.id}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer break-inside-avoid ring-1 ring-black/[0.04]"
                onClick={() => setSelected(img.id)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={img.id % 2 === 0 ? 500 : 400}
                  className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white font-semibold text-[15px] tracking-[-0.01em]">{img.alt}</p>
                    <span className="text-white/60 text-xs font-medium uppercase tracking-wider">{img.category}</span>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 delay-100">
                    <div className="h-10 w-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center ring-1 ring-white/20">
                      <ZoomIn className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
            onClick={() => setSelected(null)}
          >
            {/* Controls */}
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute top-6 right-6 h-11 w-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors ring-1 ring-white/10 z-10"
              onClick={() => setSelected(null)}
            >
              <X className="h-5 w-5" />
            </motion.button>

            <button
              className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors ring-1 ring-white/10 z-10"
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors ring-1 ring-white/10 z-10"
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              {galleryImages
                .filter((img) => img.id === selected)
                .map((img) => (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="relative max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={800}
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                      <p className="text-white font-medium text-sm">{img.alt}</p>
                      <p className="text-white/50 text-xs mt-1">{img.category}</p>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
