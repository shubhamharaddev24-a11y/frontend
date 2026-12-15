import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle
} from "lucide-react";

const SLIDES = [
  {
    id: "cinematography",
    category: "Cinematic Media & Weddings",
    headline: "A New Era of Cinematic Wedding Films",
    description:
      "CREAONNECT captures your celebrations with 4K cinema cameras, aerial drone footage, and heirloom color grading. Pre-wedding and wedding bookings now open.",
    ctaText: "Book Photoshoot",
    isBookingAction: true,
    secondaryText: "Explore Portfolio",
    secondaryLink: "/gallery",
    tabCategory: "Wedding Cinematography",
    tabTitle: "4K Heirloom Films & Pre-Wedding Shoots",
    image: "/images/hero-wedding-cinematic.jpg",
    objectPosition: "center 18%",
    floatingBadge: "4K Cinema ProRes • Studio Grade",
    statBadge: { value: "100%", label: "Cinematic Color Grade" },
    secondaryImage: "/images/wedding-marathi-tika.png"
  },
  {
    id: "marketplace",
    category: "Verified Creator Network",
    headline: "Collaborate & Earn With Verified Studio Assignments",
    description:
      "Receive curated, studio-vetted photoshoot and cinema assignments. Submit custom quotations, deliver heirloom quality, and receive escrow-backed milestone payouts.",
    ctaText: "View Live Opportunities",
    ctaLink: "/dashboard",
    secondaryText: "Apply as Creator",
    secondaryLink: "/login?mode=creator",
    tabCategory: "Creator Network",
    tabTitle: "Curated Shoots & Milestone Escrow",
    image: "/images/hero-creator-camera.jpg",
    objectPosition: "right 18%",
    floatingBadge: "Escrow Protected • Milestone Payouts",
    statBadge: { value: "100%", label: "Verified Payouts" }
  },
  {
    id: "web-development",
    category: "Web & Digital Innovation",
    headline: "Engineering High-Performance Web Platforms",
    description:
      "Custom Full-Stack MERN web applications, local Google SEO growth, and interactive digital wedding invitation portals with maps and automated RSVP.",
    ctaText: "Explore Web Solutions",
    ctaLink: "/services",
    secondaryText: "About Our Studio",
    secondaryLink: "/about",
    tabCategory: "Full-Stack Web & SEO",
    tabTitle: "Engineered for Speed • MERN & SEO",
    image: "/images/hero-web-engineering.jpg",
    objectPosition: "right center",
    floatingBadge: "MERN Stack & Local Search Architecture",
    statBadge: { value: "Custom", label: "Full-Stack Delivery" }
  },
  {
    id: "commercial-studio",
    category: "Studio & Brand Production",
    headline: "Commercial Brand Campaigns & Print Identity",
    description:
      "High-impact fashion lookbooks, Marathi Lagna-Patrika foil craft, festival flex banners, and reels tailored for brand authority and real customer enquiries.",
    ctaText: "View Studio Gallery",
    ctaLink: "/gallery",
    secondaryText: "Contact Studio Desk",
    secondaryLink: "/contact",
    tabCategory: "Brand & Print Studio",
    tabTitle: "Reels Production, Lookbooks & Flex",
    image: "/images/service-reels-cinema.jpg",
    objectPosition: "center 20%",
    floatingBadge: "Commercial Cinema & Print Identity",
    statBadge: { value: "Managed", label: "End-to-End Crew" }
  }
];

const CreaonnectNvidiaHero = () => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const SLIDE_DURATION = 6000;

  // Preload slide visuals on mount
  useEffect(() => {
    SLIDES.forEach((slide) => {
      if (slide.image) {
        const img = new Image();
        img.src = slide.image;
      }
      if (slide.secondaryImage) {
        const img = new Image();
        img.src = slide.secondaryImage;
      }
    });
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [currentIdx, isPaused]);

  const activeSlide = SLIDES[currentIdx];

  const handlePrimaryCta = () => {
    if (activeSlide.isBookingAction) {
      if (localStorage.getItem("token") && localStorage.getItem("user")) {
        navigate("/dashboard?mode=client");
      } else {
        navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
      }
    } else if (activeSlide.ctaLink) {
      navigate(activeSlide.ctaLink);
    }
  };

  return (
    <section className="relative bg-brandBg text-brandTextPrimary pt-24 sm:pt-28 pb-8 px-4 sm:px-8 lg:px-14 overflow-hidden border-b border-brandBorder transition-colors duration-300">
      <div className="absolute top-0 right-0 w-[500px] lg:w-[900px] h-full pointer-events-none opacity-40 dark:opacity-20 bg-gradient-to-l from-[#F3F4F6] via-[#FAFAFB] to-transparent dark:from-[#161914] dark:to-transparent -z-10" />

      <div className="max-w-7xl mx-auto w-full flex flex-col justify-between min-h-[520px] lg:min-h-[580px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-1 py-4 lg:py-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <AnimatePresence mode="wait">
              <Motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4"
              >
                <div className="text-[11px] font-mono font-semibold tracking-[0.22em] text-[#5E9400] dark:text-[#76B900] uppercase">
                  {activeSlide.category}
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal text-brandTextPrimary tracking-tight leading-[1.08]">
                  {activeSlide.headline}
                </h1>

                <p className="text-sm sm:text-base text-brandTextMuted max-w-xl font-light leading-relaxed">
                  {activeSlide.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#76B900] hover:bg-[#68A500] text-black text-xs sm:text-sm font-extrabold tracking-wide uppercase transition-all shadow-sm active:scale-95 select-none cursor-pointer"
                  >
                    <span>{activeSlide.ctaText}</span>
                  </button>

                  <Link
                    to={activeSlide.secondaryLink}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brandTextPrimary hover:text-[#76B900] transition-colors !no-underline group"
                  >
                    <span>{activeSlide.secondaryText}</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1 text-[#76B900]" />
                  </Link>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: FEATHERED HERO IMAGE */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div
              className="absolute -top-16 -right-10 w-[380px] sm:w-[520px] lg:w-[620px] h-[380px] sm:h-[520px] lg:h-[620px] pointer-events-none rounded-full blur-[90px] opacity-35 dark:opacity-50 -z-10"
              style={{
                background:
                  "radial-gradient(circle, rgba(118, 185, 0, 0.3) 0%, rgba(16, 185, 129, 0.12) 45%, transparent 72%)"
              }}
            />

            <AnimatePresence mode="wait">
              <Motion.div
                key={`visual-${activeSlide.id}`}
                initial={{ opacity: 0, scale: 0.97, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.97, x: -20 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative w-full max-w-xl lg:max-w-none flex items-center justify-center"
              >
                <div
                  className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] flex items-center justify-center lg:justify-end cursor-pointer select-none"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <div
                    className="relative w-full h-full flex items-center justify-center lg:justify-end overflow-hidden"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 6%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 94%, transparent 100%), linear-gradient(to bottom, rgba(0,0,0,1) 82%, transparent 100%)",
                      maskImage:
                        "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 6%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 94%, transparent 100%), linear-gradient(to bottom, rgba(0,0,0,1) 82%, transparent 100%)",
                      WebkitMaskComposite: "source-in",
                      maskComposite: "intersect"
                    }}
                  >
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.headline}
                      className="w-full h-full object-cover sm:object-contain lg:object-cover object-bottom sm:object-center transition-all duration-700 pointer-events-none select-none"
                      style={{ objectPosition: activeSlide.objectPosition || "center 15%" }}
                    />
                    <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-brandBg via-brandBg/60 to-transparent pointer-events-none" />
                    <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-brandBg via-brandBg/70 to-transparent pointer-events-none" />
                    <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-brandBg/40 to-transparent pointer-events-none" />
                  </div>

                  {/* Clean Studio Assurance Pill */}
                  <Motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.35 }}
                    className="absolute bottom-8 sm:bottom-12 left-2 sm:left-4 lg:-left-6 z-20 flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/80 dark:bg-[#0D100D]/90 backdrop-blur-md border border-white/20 dark:border-[#76B900]/40 shadow-2xl text-xs sm:text-sm text-white select-none transition-all"
                  >
                    <div className="h-5 w-5 rounded-full bg-[#76B900]/20 border border-[#76B900] flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={12} className="text-[#76B900]" />
                    </div>
                    <span className="font-medium tracking-tight text-white/95">
                      {activeSlide.floatingBadge}
                    </span>
                    {activeSlide.statBadge && (
                      <span className="bg-[#76B900] text-black text-[10px] font-black px-2 py-0.5 rounded-full ml-1">
                        {activeSlide.statBadge.value}
                      </span>
                    )}
                  </Motion.div>

                  {/* Slide Arrows */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 z-20 opacity-85 hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))
                      }
                      aria-label="Previous slide"
                      className="h-8 w-8 rounded-full bg-black/60 hover:bg-[#76B900] hover:text-black text-white/90 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((prev) => (prev + 1) % SLIDES.length)}
                      aria-label="Next slide"
                      className="h-8 w-8 rounded-full bg-black/60 hover:bg-[#76B900] hover:text-black text-white/90 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM PROGRESS SLIDER TABS */}
        <div className="pt-6 sm:pt-10 border-t border-brandBorder">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === currentIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className="group text-left focus:outline-none transition-all cursor-pointer select-none"
                >
                  <div className="h-[3.5px] w-full bg-brandBorder relative overflow-hidden rounded-full mb-2.5">
                    {isActive ? (
                      <div
                        key={`prog-${currentIdx}-${isPaused}`}
                        className="h-full bg-[#76B900] rounded-full origin-left"
                        style={{
                          animation: `heroTabProgress ${SLIDE_DURATION}ms linear forwards`,
                          animationPlayState: isPaused ? "paused" : "running"
                        }}
                      />
                    ) : (
                      <div className="h-full w-0 group-hover:w-full group-hover:bg-[#76B900]/40 transition-all duration-300" />
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div
                      className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${
                        isActive
                          ? "text-brandTextPrimary"
                          : "text-brandTextMuted group-hover:text-brandTextPrimary"
                      }`}
                    >
                      {slide.tabCategory}
                    </div>

                    <div
                      className={`text-xs font-semibold line-clamp-1 transition-colors ${
                        isActive
                          ? "text-[#76B900]"
                          : "text-brandTextMuted group-hover:text-brandTextPrimary"
                      }`}
                    >
                      {slide.tabTitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreaonnectNvidiaHero;
