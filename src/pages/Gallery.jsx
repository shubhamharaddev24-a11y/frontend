import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, Expand, ArrowRight } from "lucide-react";
import { useContent } from "../contexts/ContentContext";

const categories = [
  { id: "all", label: "ALL WORK" },
  { id: "wedding", label: "WEDDING FILMS & MOMENTS" },
  { id: "prewedding", label: "PRE-WEDDING & PORTRAITS" },
  { id: "banner", label: "FLEX & EVENT BANNERS" },
];

const DEFAULT_IMAGES = [
  {
    category: "wedding",
    imageUrl: "/images/wedding-varmala-moment.jpg",
    title: "Traditional Marathi Varmala & sacred wedding celebration.",
    aspectRatio: "4/5",
    objectPosition: "center 20%",
  },
  {
    category: "wedding",
    imageUrl: "/images/wedding-marathi-couple.jpg",
    title: "Intimate golden-hour bridal & couple portrait.",
    aspectRatio: "4/5",
    objectPosition: "center 18%",
  },
  {
    category: "wedding",
    imageUrl: "/images/marathi-wedding-ritual.jpg",
    title: "Evening wedding rituals under festive studio lights.",
    aspectRatio: "4/5",
    objectPosition: "center 20%",
  },
  {
    category: "prewedding",
    imageUrl: "/images/prewedding-palace-arch.jpg",
    title: "Architectural palace archway pre-wedding session.",
    aspectRatio: "4/5",
    objectPosition: "center 20%",
  },
  {
    category: "prewedding",
    imageUrl: "/images/prewedding-temple-steps.jpg",
    title: "Candid twilight pre-wedding shoot on heritage stone steps.",
    aspectRatio: "4/5",
    objectPosition: "center 20%",
  },
  {
    category: "banner",
    imageUrl: "/images/service-design-atelier.jpg",
    title: "Bespoke stationery, Marathi Lagna-Patrika & brand print craft.",
    aspectRatio: "4/5",
    objectPosition: "center center",
  },
];

const Gallery = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const { getSection, formatImageUrl } = useContent();

  const cmsData = getSection("portfolio_items", { items: DEFAULT_IMAGES });
  const allImages = (cmsData.items && cmsData.items.length > 0) ? cmsData.items : DEFAULT_IMAGES;

  const filteredImages = activeCategory === "all"
    ? allImages
    : allImages.filter((img) =>
      img.category === activeCategory ||
      (activeCategory === "wedding" && img.category === "weddings") ||
      (activeCategory === "banner" && (img.category === "banners" || img.category === "banner"))
    );

  // Keyboard navigation for HD Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((prev) => (prev + 1) % filteredImages.length);
      if (e.key === "ArrowLeft") setLightboxIdx((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filteredImages.length]);

  return (
    <div className="bg-brandBg text-brandTextPrimary min-h-screen pb-20 pt-32 px-6 sm:px-12">
      <section className="mx-auto max-w-7xl space-y-12">
        <Motion.div
          className="text-center max-w-3xl mx-auto space-y-4"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brandAccent"
          >
            PORTFOLIO & GALLERY
          </Motion.p>
          <Motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-brandTextPrimary font-normal leading-tight"
          >
            Timeless Love Stories & Visual Collections
          </Motion.h1>
          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-brandTextMuted font-light leading-relaxed"
          >
            A curated glimpse into our wedding films, pre-wedding couple shoots, and branding design work.
          </Motion.p>
        </Motion.div>

        {/* Filter Tabs with sliding pill indicator */}
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-3 border-b border-brandBorder/60 pb-6"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <Motion.button
                key={cat.id}
                type="button"
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIdx(null);
                }}
                className={`relative px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? "!text-black font-bold"
                    : "bg-brandSurface border border-brandBorder/60 text-brandTextMuted hover:text-brandTextPrimary"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="galleryActiveFilterPill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#76B900] shadow-md shadow-[#76B900]/20"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </Motion.button>
            );
          })}
        </Motion.div>

        {/* Masonry / Grid with Staggered Entrance & Filter Layout Transitions */}
        <Motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <Motion.button
                layout
                type="button"
                key={img.id || img.imageUrl || img.src || idx}
                initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min((idx % 6) * 0.06, 0.32),
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                onClick={() => setLightboxIdx(idx)}
                className="group relative text-left overflow-hidden bg-brandSurface aspect-[4/5] shadow-sm hover:shadow-xl rounded-2xl border border-brandBorder/50 transition-shadow duration-300 cursor-zoom-in"
              >
                <img
                  src={formatImageUrl(img.imageUrl || img.src)}
                  alt={img.title || img.alt || "Portfolio image"}
                  loading={idx < 6 ? "eager" : "lazy"}
                  fetchPriority={idx < 3 ? "high" : "auto"}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
                  style={{ objectPosition: img.objectPosition || "center 20%" }}
                />
                <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/55 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-white/15">
                  <Expand size={14} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 pointer-events-none">
                  <p className="text-xs text-white/95 font-serif leading-snug">
                    {img.title || img.alt}
                  </p>
                </div>
              </Motion.button>
            ))}
          </AnimatePresence>
        </Motion.div>
      </section>

      {/* Full-Screen HD Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && filteredImages[lightboxIdx] && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
            className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {filteredImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + filteredImages.length) % filteredImages.length)}
                  className="absolute left-3 sm:left-6 h-11 w-11 rounded-full bg-white/10 hover:bg-[#76B900] hover:text-black text-white flex items-center justify-center transition-all"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredImages.length)}
                  className="absolute right-3 sm:right-6 h-11 w-11 rounded-full bg-white/10 hover:bg-[#76B900] hover:text-black text-white flex items-center justify-center transition-all"
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <Motion.div
              key={lightboxIdx}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl w-full flex flex-col items-center gap-4"
            >
              <img
                src={formatImageUrl(filteredImages[lightboxIdx].imageUrl || filteredImages[lightboxIdx].src)}
                alt={filteredImages[lightboxIdx].title || "Portfolio preview"}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-white/10"
              />
              <div className="w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#141210]/90 border border-white/10 text-white">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#76B900]">
                    {filteredImages[lightboxIdx].category || "Portfolio"}
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-neutral-100">
                    {filteredImages[lightboxIdx].title || "CREAONNECT Curated Work"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null);
                    if (localStorage.getItem("token") && localStorage.getItem("user")) {
                      navigate("/dashboard?mode=client");
                    } else {
                      navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black flex items-center gap-1.5 shrink-0 transition-transform active:scale-95 cursor-pointer"
                >
                  <span>Book Similar Shoot</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
