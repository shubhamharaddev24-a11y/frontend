import React from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Code2,
  ShieldCheck
} from "lucide-react";
import EnvelopeCard from "../components/EnvelopeCard";

const STUDIO_METRICS = [
  { value: "1990s", label: "Family Studio Roots" },
  { value: "25+ Yrs", label: "Community Trust" },
  { value: "6 Divisions", label: "Media, Print & Tech" },
  { value: "3 Pillars", label: "Create · Innovate · Connect" }
];

const CRAFT_MOSAIC = [
  {
    src: "/images/about-vintage-heritage.jpg",
    alt: "1990s family studio photography heritage on classic medium-format film",
    tag: "Heritage Photography",
    caption: "25+ Years of Portrait Craft",
    objectPosition: "center top"
  },
  {
    src: "/images/pillar-innovate-tech.jpg",
    alt: "Full-stack web development workstation building modern software platforms",
    tag: "Web Engineering",
    caption: "Custom MERN Apps & Portals",
    objectPosition: "center center"
  },
  {
    src: "/images/service-design-atelier.jpg",
    alt: "Graphic branding stationery, paper swatches, and bespoke print foil craft",
    tag: "Design & Print",
    caption: "Branding, Flex & Invitations",
    objectPosition: "center center"
  },
  {
    src: "/images/service-reels-cinema.jpg",
    alt: "On-set cinema and digital social reel production workflow",
    tag: "Cinema & Growth",
    caption: "4K Films, Reels & Local SEO",
    objectPosition: "center top"
  }
];

const TIMELINE_MILESTONES = [
  {
    era: "1990s",
    title: "Shubham Studio Foundations",
    detail: "Began as a dedicated local portrait, wedding, and archival photo-print business built on personal relationships."
  },
  {
    era: "2000s–2010s",
    title: "Printing, Flex & Digital Seva",
    detail: "Expanded into traditional Marathi Lagna-Patrika, commercial flex signage, urgent documentation prints, and event videography."
  },
  {
    era: "Today",
    title: "CREAONNECT Multidisciplinary Studio",
    detail: "Evolved into a unified studio blending visual arts, full-stack web engineering, SEO growth, and supervised creator fulfillment."
  }
];

const PILLARS = [
  {
    number: "01",
    title: "CREATE",
    subtitle: "Visual Arts, Cinema & Print",
    description:
      "4K wedding cinema, outdoor pre-weddings, archival studio framing, traditional Marathi Lagna-Patrika, and commercial flex branding.",
    icon: Camera
  },
  {
    number: "02",
    title: "INNOVATE",
    subtitle: "Full-Stack Web & Digital Growth",
    description:
      "Fast MERN web platforms, custom business websites, interactive digital invitations, local SEO rankings, and targeted campaign reels.",
    icon: Code2
  },
  {
    number: "03",
    title: "CONNECT",
    subtitle: "Supervised Studio & Creators",
    description:
      "Every commission is vetted in-house—executed by our core studio team or matched with verified creators under milestone escrow protection.",
    icon: ShieldCheck
  }
];

const About = () => {
  const reduceMotion = useReducedMotion();

  const fadeProps = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
        };

  return (
    <div className="pt-[88px] sm:pt-[92px] bg-white dark:bg-[#090A09] text-[#09090B] dark:text-[#FAF6F0] min-h-screen transition-colors duration-300 overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. EDITORIAL ABOUT US HEADER (WHO WE ARE — NOT A HOME LANDING HERO) */}
      {/* =================================================================== */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] dark:border-white/[0.08] bg-gradient-to-b from-[#F4F7EE] via-white to-white dark:from-[#12160D] dark:via-[#0B0C0A] dark:to-[#090A09]">
        {/* Subtle Ambient Emerald Wash at Top Center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#76B900]/15 dark:bg-[#76B900]/12 blur-[110px]"
        />

        {/* Delicate Architectural Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 320"
          fill="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-40 opacity-35 dark:opacity-25"
        >
          <Motion.path
            d="M 0 280 Q 420 120 1200 220"
            stroke="#76B900"
            strokeWidth="1"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.35, ease: "easeOut" }}
          />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pt-14 sm:pt-20 pb-14 sm:pb-16 text-center">
          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#5E9400] dark:text-[#8CE000]"
          >
            ABOUT CREAONNECT
          </Motion.p>

          <Motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal text-[#09090B] dark:text-[#FAF6F0] tracking-tight leading-[1.1] max-w-3xl mx-auto"
          >
            Built from a 25+ year family studio. Evolved into a connected creative &amp; digital agency.
          </Motion.h1>

          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-5 text-sm sm:text-base text-[#374151] dark:text-[#B5B0A8] font-light leading-relaxed max-w-2xl mx-auto"
          >
            We exist at the intersection of human storytelling and practical technology &mdash; serving families with timeless weddings, portraits, and prints while building modern websites, branding, SEO campaigns, and supervised creator workflows for growing businesses.
          </Motion.p>

          {/* Factual Anchor Bar */}
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-xl overflow-hidden bg-[#E5E7EB] dark:bg-white/[0.08] border border-[#E5E7EB] dark:border-white/[0.08]"
          >
            {STUDIO_METRICS.map((item) => (
              <div
                key={item.value}
                className="bg-white/95 dark:bg-[#101110]/95 px-4 py-5 text-center"
              >
                <p className="font-serif text-xl sm:text-2xl text-[#5E9400] dark:text-[#8CE000]">
                  {item.value}
                </p>
                <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#374151] dark:text-[#A39E98]">
                  {item.label}
                </p>
              </div>
            ))}
          </Motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. OUR STORY, TIMELINE & MULTIDISCIPLINARY CRAFT MOSAIC             */}
      {/* =================================================================== */}
      <section className="bg-[#FAFAFA] dark:bg-[#0D0E0D] border-b border-[#E5E7EB] dark:border-white/[0.08] transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Column: Narrative + Vertical Timeline */}
            <div className="lg:col-span-6 space-y-8">
              <Motion.div {...fadeProps(0)} className="space-y-4">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#5E9400] dark:text-[#8CE000]">
                  OUR STORY &amp; EVOLUTION
                </p>
                <h2 className="font-serif text-3xl sm:text-[2.25rem] font-normal text-[#09090B] dark:text-[#FAF6F0] leading-[1.14] tracking-tight">
                  More than cameras &mdash; one studio across media, design, printing &amp; web engineering.
                </h2>
                <p className="text-sm text-[#27272A] dark:text-[#A8A39B] font-light leading-relaxed">
                  What started in Murbad as our family&rsquo;s trusted photography counter and digital print shop grew organically alongside the people we served. Families returned for milestones; local shops needed hoardings, invitations, digital menus, websites, and online reach.
                </p>
                <p className="text-sm text-[#27272A] dark:text-[#A8A39B] font-light leading-relaxed">
                  <strong>CREAONNECT</strong> brings all of those disciplines into a single managed platform: in-house craftsmanship backed by curated specialists, clear studio pricing, and end-to-end accountability.
                </p>
              </Motion.div>

              {/* Compact Vertical Timeline */}
              <div className="relative pl-7 space-y-6 pt-2">
                <div
                  aria-hidden="true"
                  className="absolute left-[4.5px] top-2 bottom-2 w-px bg-[#D1D5DB] dark:bg-white/[0.14]"
                />
                {TIMELINE_MILESTONES.map((step, idx) => (
                  <Motion.div
                    key={step.era}
                    {...fadeProps(0.08 * (idx + 1))}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 top-1.5 w-2.5 h-2.5 rounded-full bg-[#76B900] ring-4 ring-[#76B900]/20"
                    />
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#5E9400] dark:text-[#8CE000]">
                        {step.era}
                      </span>
                      <span className="text-sm font-medium text-[#09090B] dark:text-[#FAF6F0]">
                        {step.title}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#374151] dark:text-[#A39E98] font-light leading-relaxed">
                      {step.detail}
                    </p>
                  </Motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: 2x2 Multidisciplinary Visual Mosaic */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {CRAFT_MOSAIC.map((tile, idx) => (
                <Motion.figure
                  key={tile.tag}
                  {...fadeProps(0.08 * idx)}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className={`group relative overflow-hidden rounded-xl border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#141514] shadow-sm transition-shadow hover:shadow-xl ${
                    idx % 2 === 1 ? "sm:translate-y-4" : ""
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#121110]">
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: tile.objectPosition }}
                    />
                  </div>
                  <figcaption className="px-3.5 py-3 border-t border-[#E5E7EB] dark:border-white/[0.06]">
                    <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#5E9400] dark:text-[#8CE000] font-semibold">
                      {tile.tag}
                    </span>
                    <span className="mt-0.5 block font-serif text-sm sm:text-[15px] text-[#09090B] dark:text-[#FAF6F0]">
                      {tile.caption}
                    </span>
                  </figcaption>
                </Motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. HOW WE WORK — THREE PILLARS CARDS                                */}
      {/* =================================================================== */}
      <section className="bg-white dark:bg-[#090A09] border-b border-[#E5E7EB] dark:border-white/[0.08] transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-20 space-y-10">
          <Motion.div
            {...fadeProps(0)}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-2.5 max-w-xl">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#5E9400] dark:text-[#8CE000]">
                OUR OPERATING MODEL
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#09090B] dark:text-[#FAF6F0] tracking-tight">
                Three disciplines. One accountable team.
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#5E9400] dark:text-[#8CE000] hover:underline shrink-0"
            >
              <span>Explore All 6 Service Divisions</span>
              <ArrowRight size={14} />
            </Link>
          </Motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Motion.div
                  key={pillar.number}
                  {...fadeProps(0.08 * (idx + 1))}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="rounded-xl border border-[#E5E7EB] dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#121312] p-6 sm:p-7 flex flex-col justify-between space-y-5 transition-colors hover:border-[#76B900]/50"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-[#76B900]/12 border border-[#76B900]/25 flex items-center justify-center text-[#5E9400] dark:text-[#8CE000]">
                        <Icon size={18} strokeWidth={1.7} />
                      </div>
                      <span className="font-serif text-2xl text-[#5E9400] dark:text-[#76B900]">
                        {pillar.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#09090B] dark:text-[#FAF6F0]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 font-serif text-xl text-[#09090B] dark:text-[#FAF6F0]">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#374151] dark:text-[#A39E98] font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. PRESERVED SPECIAL NOTE ENVELOPE SECTION                          */}
      {/* =================================================================== */}
      <section
        id="special-note"
        className="scroll-mt-24 bg-[#F8F9FA] dark:bg-[#0D0E0D] transition-colors duration-300"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16 sm:py-20 flex flex-col items-center justify-center text-center gap-5">
          <Motion.div {...fadeProps(0)} className="flex flex-col items-center gap-5">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#5E9400] dark:text-[#8CE000]">
              A SPECIAL NOTE
            </p>

            <EnvelopeCard
              title="Thank You"
              subtitle="It's so nice that you took the time to read our story."
              body="Wishing you a fantastic day ahead!"
              signature="CREAONNECT"
              useLogoSeal={true}
            />

            <p className="text-xs text-[#374151] dark:text-[#B8ABA0] italic font-light">
              Hover or tap the envelope seal to open the letter.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#76B900] hover:bg-[#86D100] text-[#09090B] font-semibold text-xs tracking-wide transition-colors"
              >
                <span>View Our Portfolio</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] border border-[#D1D5DB] dark:border-white/15 text-xs font-medium text-[#09090B] dark:text-[#FAF6F0] hover:border-[#76B900] transition-colors"
              >
                <span>Contact Studio</span>
              </Link>
            </div>
          </Motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
