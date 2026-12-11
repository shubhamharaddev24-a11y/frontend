import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import EnvelopeCard from "../components/EnvelopeCard";

const TIMELINE_MILESTONES = [
  {
    era: "1990s",
    label: "A family business begins"
  },
  {
    era: "2000s",
    label: "Expanding creative services"
  },
  {
    era: "Today",
    label: "A connected creative studio"
  }
];

const PILLARS = [
  {
    number: "01",
    title: "CREATE",
    description: "Preserving emotions through visual storytelling."
  },
  {
    number: "02",
    title: "INNOVATE",
    description: "Building digital solutions for a smarter tomorrow."
  },
  {
    number: "03",
    title: "CONNECT",
    description: "Bridging people, ideas and opportunities."
  }
];

const Eyebrow = ({ label, onDark = false }) => (
  <p
    className={`text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.24em] ${
      onDark ? "text-[#8CE000]" : "text-[#5E9400] dark:text-[#8CE000]"
    }`}
  >
    {label}
  </p>
);

const About = () => {
  const reduceMotion = useReducedMotion();
  const [storyExpanded, setStoryExpanded] = useState(false);

  const fadeProps = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
        };

  const scrollToStory = () => {
    const el = document.getElementById("our-story");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="pt-[88px] sm:pt-[92px] bg-white dark:bg-[#090A09] text-[#09090B] dark:text-[#FAF6F0] min-h-screen transition-colors duration-300 overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. CHIAROSCURO STUDIO HERO (ABOUT CREAONNECT)                       */}
      {/* =================================================================== */}
      <section className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#090A09] text-white">
        {/* Background Studio Shoot Photography — anchored to top so heads & softbox never crop */}
        <div aria-hidden="true" className="absolute inset-0">
          <Motion.img
            src="/images/about-studio-hero.jpg"
            alt="CREAONNECT cinematographer adjusting cinema rig under softbox studio lighting for a bridal shoot"
            initial={reduceMotion ? false : { scale: 1.06, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 0.95 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-[76%_top] sm:object-[72%_top] lg:object-right-top"
            loading="eager"
            decoding="async"
          />
          {/* Deep Left Chiaroscuro Negative-Space Blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A09] via-[#090A09]/85 sm:via-[#090A09]/70 lg:via-[#090A09]/45 to-transparent" />
          {/* Vertical Top & Bottom Soft Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A09] via-transparent to-[#090A09]/65" />
          {/* Right Edge Vignette */}
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090A09]/75 to-transparent" />
        </div>

        {/* Subtle Architectural Green Orbital Curve (Top-Left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          fill="none"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] opacity-40"
        >
          <Motion.path
            d="M 10 420 C 90 210, 260 65, 520 15"
            stroke="#76B900"
            strokeWidth="1"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.15, ease: "easeOut" }}
          />
        </svg>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
          <div className="max-w-xl space-y-6">
            <Motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <Eyebrow label="ABOUT CREAONNECT" onDark />
            </Motion.div>

            <Motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] font-normal text-[#FAF6F0] tracking-tight leading-[1.06]"
            >
              Bringing creativity,
              <br />
              technology and
              <br />
              people together.
            </Motion.h1>

            <Motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="text-sm sm:text-[15px] text-[#D4D0C8] font-light leading-relaxed max-w-md"
            >
              CREAONNECT is a creative and digital studio built to turn ideas
              into meaningful experiences &mdash; from capturing life&rsquo;s
              most precious moments to building innovative digital solutions.
            </Motion.p>

            <Motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="pt-1 flex items-center gap-4"
            >
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[4px] bg-[#76B900] hover:bg-[#86D100] text-[#09090B] font-semibold text-xs sm:text-[13px] tracking-wide transition-all shadow-lg shadow-black/40"
              >
                Explore Our Services
              </Link>
              <button
                type="button"
                onClick={scrollToStory}
                aria-label="Scroll to Our Story"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-neutral-300 hover:text-[#8CE000] hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <ArrowRight size={17} strokeWidth={1.6} />
              </button>
            </Motion.div>
          </div>
        </div>

        {/* Stacked Micro-Caption positioned cleanly clear of floating chat buttons */}
        <Motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex flex-col gap-0.5 absolute bottom-8 right-24 lg:right-28 z-10 border-l border-white/35 pl-3.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.22em] text-white/85 leading-relaxed"
        >
          <span>Create</span>
          <span>Innovate</span>
          <span>Connect</span>
        </Motion.div>
      </section>

      {/* =================================================================== */}
      {/* 2. OUR STORY — POLAROID HERITAGE MONTAGE & TIMELINE                 */}
      {/* =================================================================== */}
      <section
        id="our-story"
        className="scroll-mt-24 relative border-t border-[#E5E7EB] dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#101110] transition-colors duration-300"
      >
        {/* Subtle Green Orbital Curve (Right Accent) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 500"
          fill="none"
          className="pointer-events-none absolute -top-10 -right-16 w-[300px] h-[380px] opacity-35"
        >
          <Motion.path
            d="M 380 40 C 260 150, 230 320, 310 470"
            stroke="#76B900"
            strokeWidth="1"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.25, ease: "easeOut" }}
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Tilted Dual Polaroid Prints with Geometric Green Framing */}
            <div className="lg:col-span-5 flex items-center justify-center py-4 sm:py-6">
              <div className="relative w-full max-w-[390px] sm:max-w-[430px] h-[270px] sm:h-[300px]">
                {/* Geometric Thin Green Accent Wireframes Behind Photos */}
                <Motion.div
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.15 }}
                  className="absolute top-1 left-[52%] right-2 bottom-[42%] border border-[#76B900]/45 pointer-events-none"
                />
                <Motion.div
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.22 }}
                  className="absolute bottom-2 left-2 w-[36%] h-[36%] border border-[#76B900]/45 pointer-events-none"
                />

                {/* Back Left Tilted Heritage Photo (1990s Studio Roots) */}
                <Motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 24, rotate: -7 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -3 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="group absolute top-0 left-0 w-[62%] sm:w-[60%] aspect-[4/3] bg-[#F3EFE7] p-1.5 sm:p-2 shadow-2xl shadow-black/25 dark:shadow-black/70 border border-black/10 transition-transform duration-500 hover:-rotate-1 hover:z-20"
                >
                  <div className="w-full h-full overflow-hidden bg-[#171513]">
                    <img
                      src="/images/about-vintage-heritage.jpg"
                      alt="1990s Indian master photographer focusing a vintage medium-format camera"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Motion.div>

                {/* Front Right Overlapping Tilted Photo (Modern Craft & Gear) */}
                <Motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 6 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="group absolute bottom-0 right-0 w-[62%] sm:w-[60%] aspect-[4/3] bg-[#F3EFE7] p-1.5 sm:p-2 shadow-2xl shadow-black/30 dark:shadow-black/80 border border-black/10 z-10 transition-transform duration-500 hover:rotate-0"
                >
                  <div className="w-full h-full overflow-hidden bg-[#12100E]">
                    <img
                      src="/images/about-modern-gear.jpg"
                      alt="Modern mirrorless cinema camera resting on a dark walnut studio workbench"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Motion.div>
              </div>
            </div>

            {/* Center Column: Story Heading, Summary & Know More Trigger */}
            <Motion.div
              {...fadeProps(0.08)}
              className="lg:col-span-4 space-y-5"
            >
              <Eyebrow label="OUR STORY" />

              <h2 className="font-serif text-3xl sm:text-[2.15rem] font-normal text-[#09090B] dark:text-[#FAF6F0] leading-[1.12] tracking-tight">
                Rooted in experience.
                <br />
                Growing with innovation.
              </h2>

              <p className="text-xs sm:text-[13.5px] text-[#27272A] dark:text-[#A8A39B] font-light leading-relaxed">
                What began as a 25+ year family business in photography,
                printing and creative services has now evolved into a
                multidisciplinary studio &mdash; blending tradition with
                technology.
              </p>

              <AnimatePresence initial={false}>
                {storyExpanded && (
                  <Motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-1 pb-2 space-y-2.5 text-xs text-[#374151] dark:text-[#9A958E] font-light leading-relaxed border-l-2 border-[#76B900] pl-3.5">
                      <p>
                        Founded across generations of family trust in wedding
                        portraiture, Marathi ritual documentation, and print
                        craftsmanship, CREAONNECT expands that studio ethic into
                        modern full-stack engineering and verified creator
                        fulfillment.
                      </p>
                      <Link
                        to="/gallery"
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5E9400] dark:text-[#8CE000] hover:underline"
                      >
                        Explore Portfolio <ArrowUpRight size={12} />
                      </Link>
                    </div>
                  </Motion.div>
                )}
              </AnimatePresence>

              <div>
                <button
                  type="button"
                  onClick={() => setStoryExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#09090B] dark:text-[#FAF6F0] border-b border-[#09090B]/40 dark:border-white/40 pb-1 hover:text-[#5E9400] dark:hover:text-[#8CE000] hover:border-[#76B900] transition-colors cursor-pointer"
                >
                  <span>{storyExpanded ? "Show Less" : "Know More About Us"}</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>
            </Motion.div>

            {/* Right Column: Vertical Green Milestone Timeline */}
            <Motion.div
              {...fadeProps(0.16)}
              className="lg:col-span-3 lg:pl-4"
            >
              <div className="relative pl-7 space-y-8">
                {/* Continuous Vertical Track */}
                <div
                  aria-hidden="true"
                  className="absolute left-[4.5px] top-2 bottom-2 w-px bg-[#D1D5DB] dark:bg-white/[0.15]"
                />

                {TIMELINE_MILESTONES.map((item, idx) => (
                  <Motion.div
                    key={item.era}
                    {...fadeProps(0.14 + idx * 0.12)}
                    className="relative"
                  >
                    {/* Active Green Node Marker */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 top-1.5 w-2.5 h-2.5 rounded-full bg-[#76B900] ring-4 ring-[#76B900]/20"
                    />
                    <p className="text-sm sm:text-base font-medium text-[#5E9400] dark:text-[#8CE000] leading-none">
                      {item.era}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-[12.5px] text-[#374151] dark:text-[#A8A39B] font-light">
                      {item.label}
                    </p>
                  </Motion.div>
                ))}
              </div>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. OUR THREE PILLARS ARCHITECTURAL BAND                             */}
      {/* =================================================================== */}
      <section
        id="pillars"
        className="scroll-mt-24 relative border-t border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#090A09] transition-colors duration-300 overflow-hidden"
      >
        {/* Subtle Bottom-Right Orbital Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 280"
          fill="none"
          className="pointer-events-none absolute -bottom-14 -right-12 w-[260px] h-[220px] opacity-35"
        >
          <Motion.path
            d="M 40 260 C 120 120, 230 50, 350 30"
            stroke="#76B900"
            strokeWidth="1"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.25, ease: "easeOut" }}
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Intro Column */}
            <Motion.div {...fadeProps(0)} className="lg:col-span-4 space-y-3">
              <Eyebrow label="OUR THREE PILLARS" />
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#09090B] dark:text-[#FAF6F0] leading-snug tracking-tight">
                Three principles. One vision.
              </h2>
            </Motion.div>

            {/* Right 3 Numbered Vertical-Divider Columns */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {PILLARS.map((pillar, index) => (
                <Motion.div
                  key={pillar.number}
                  {...fadeProps(0.06 * (index + 1))}
                  className="sm:border-l border-[#E5E7EB] dark:border-white/[0.09] sm:pl-6 space-y-1.5"
                >
                  <span className="block font-serif text-3xl sm:text-[2.1rem] font-normal text-[#5E9400] dark:text-[#76B900] leading-none">
                    {pillar.number}
                  </span>
                  <h3 className="text-xs sm:text-[13.5px] font-bold uppercase tracking-[0.12em] text-[#09090B] dark:text-[#FAF6F0] pt-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[12.5px] text-[#374151] dark:text-[#A39E98] font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </Motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. PRESERVED SPECIAL NOTE ENVELOPE SECTION                          */}
      {/* =================================================================== */}
      <section
        id="special-note"
        className="scroll-mt-24 border-t border-[#E5E7EB] dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#0D0E0D] transition-colors duration-300"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16 sm:py-20 flex flex-col items-center justify-center text-center gap-5">
          <Motion.div {...fadeProps(0)} className="flex flex-col items-center gap-5">
            <Eyebrow label="A SPECIAL NOTE" />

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
                to="/dashboard?mode=client"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#76B900] hover:bg-[#86D100] text-[#09090B] font-semibold text-xs tracking-wide transition-colors"
              >
                <span>Book a Service</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] border border-[#D1D5DB] dark:border-white/15 text-xs font-medium text-[#09090B] dark:text-[#FAF6F0] hover:border-[#76B900] transition-colors"
              >
                <span>View Portfolio</span>
              </Link>
            </div>
          </Motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
