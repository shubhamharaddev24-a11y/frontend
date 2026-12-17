import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  X
} from "lucide-react";
import { serviceService } from "../services";

const DIVISIONS = [
  {
    id: "photography",
    pillar: "CREATE",
    number: "01",
    categoryMatch: ["photography", "videography"],
    title: "Media Services & Visual Arts",
    poeticSummary:
      "Quiet glances caught in golden-hour light. 4K wedding cinema films, outdoor pre-weddings & heirloom portraits calibrated for timeless keepsakes.",
    tagline: "4K Cinematic Wedding Films & Heritage Portraiture",
    description:
      "Preserving real emotions through 4K wedding cameras, aerial drone footage, and natural color editing for weddings and family celebrations.",
    image: "/images/pillar-create-cinema.jpg",
    objectPosition: "center 22%",
    imageAlt: "Maharashtrian wedding couple in emerald silk walking under warm palace arches",
    features: [
      "Wedding photography & cinematic 4K video films",
      "Sunset outdoor pre-wedding shoots with drone capture",
      "Engagements, Haldi, birthdays & private celebrations",
      "Instant studio portrait printing & visa compliance",
      "Heirloom album design, acrylic framing & lamination",
      "Scanning & digital restoration of vintage family photos"
    ],
    ctaText: "Book Photoshoot",
    ctaLink: "/dashboard?mode=client"
  },
  {
    id: "design-branding",
    pillar: "CREATE",
    number: "02",
    categoryMatch: ["printing"],
    title: "Design & Graphic Branding",
    poeticSummary:
      "Textured handmade papers, traditional Marathi Lagna-Patrika gold foil & commanding brand identity built with editorial restraint.",
    tagline: "High-Impact Print Media, Flex & Brand Identity",
    description:
      "Clean logos, event flex banners, traditional Marathi invitation stationery, and shop packaging ready for crisp printing.",
    image: "/images/service-design-atelier.jpg",
    objectPosition: "center center",
    imageAlt: "Luxury wedding invitation cotton cards with wax seal and swatches on basalt stone",
    features: [
      "Traditional Marathi Lagna-Patrika & bespoke invitations",
      "Political campaign banners, hoardings & flex layouts",
      "Shop-front 3D glow-sign boards & corporate assets",
      "Visiting cards, brochures, flyers & brand kits",
      "Vector emblems & social festival campaign packs",
      "Rapid print production coordination with clean finish"
    ],
    ctaText: "Order Design Service",
    ctaLink: "/contact"
  },
  {
    id: "web-dev",
    pillar: "INNOVATE",
    number: "03",
    categoryMatch: ["digital"],
    title: "Business Websites & Online Portals",
    poeticSummary:
      "Fast, mobile-friendly websites for shops and companies, interactive wedding invite pages, and custom online booking systems.",
    tagline: "Custom Business Websites & Digital Invite Portals",
    description:
      "Clean websites built so customers can quickly view your services, find your location on Google Maps, and enquire or book on WhatsApp.",
    image: "/images/pillar-innovate-tech.jpg",
    objectPosition: "center 45%",
    imageAlt: "Dark studio workspace with monitor showing custom website layout and camera",
    features: [
      "Custom websites for businesses, shops, schools & clinics",
      "Fast mobile-friendly pages built to convert visitors into calls",
      "Digital wedding invitation web pages with Google Maps & RSVP",
      "Online UPI / card payment integration & admin dashboards",
      "Domain name, hosting setup & speed optimization included",
      "Ongoing updates, backups & friendly local support"
    ],
    ctaText: "Book Website Project",
    ctaLink: "/dashboard?mode=client"
  },
  {
    id: "digital-marketing",
    pillar: "INNOVATE",
    number: "04",
    categoryMatch: ["digital", "videography"],
    title: "Google Maps & Social Media Promotion",
    poeticSummary:
      "Engaging promotional Reels paired with top Google Maps visibility—turning nearby mobile searches into daily shop calls.",
    tagline: "Google Map Visibility & Promotional Video Reels",
    description:
      "Short promotional videos and Google search setup designed to help businesses across Murbad, Thane, and Mumbai get more walk-ins and calls.",
    image: "/images/service-reels-cinema.jpg",
    objectPosition: "center 20%",
    imageAlt: "Cinematographer and director operating a 4K gimbal camera rig in a lit studio",
    features: [
      "Google Business & Map setup so nearby customers find you first",
      "Higher visibility when customers search on Google",
      "Short Instagram Reels & YouTube Shorts shoots for your brand",
      "Targeted Facebook, Instagram & Google local ads",
      "Direct WhatsApp inquiry button & lead follow-up setup",
      "Authentic customer review growth for local trust"
    ],
    ctaText: "Start Growth Campaign",
    ctaLink: "/contact"
  },
  {
    id: "cyber-dtp",
    pillar: "CONNECT",
    number: "05",
    categoryMatch: ["printing"],
    title: "Cyber Desk & Archival Print",
    poeticSummary:
      "Museum-grade leather heirloom albums, framed monochrome prints & dependable Saralgaon DTP, biodata and citizen documentation support.",
    tagline: "Archival Albums, DTP & Saralgaon Citizen Desk",
    description:
      "Crafted physical photo albums alongside accurate same-day Marathi/English DTP, academic admissions, and official e-governance services in Saralgaon.",
    image: "/images/service-print-desk.jpg",
    objectPosition: "center center",
    imageAlt: "Leather-bound wedding photo albums and framed monochrome prints on dark walnut bench",
    features: [
      "Leather-bound Karizma & archival wedding albums",
      "Custom Marathi / English marriage biodata & resumes",
      "College admissions, exam forms & scholarship filings",
      "Aadhaar updates, PAN card & digital identity eKYC",
      "High-volume color printing, xerox & framing",
      "Walk-in support opposite Saralgaon Police Chowki"
    ],
    ctaText: "Enquire Studio Desk",
    ctaLink: "https://wa.me/918830331309?text=Hi%20CREAONNECT%20Cyber%20Desk%2C%20I%20need%20assistance.",
    isExternal: true
  },
  {
    id: "creator-marketplace",
    pillar: "CONNECT",
    number: "06",
    categoryMatch: ["photography", "videography"],
    title: "Verified Creator Network",
    poeticSummary:
      "Real shoot opportunities for skilled photographers, videographers & drone operators—send your price quote and get guaranteed payout.",
    tagline: "Studio-Verified Shoot Jobs & Guaranteed Payouts",
    description:
      "Every booking is reviewed by CREAONNECT first. Approved creators view real requirements, quote their own price, keep client privacy safe, and get paid reliably on completion.",
    image: "/images/hero-creator-camera.jpg",
    objectPosition: "center center",
    imageAlt: "Matte black cinema camera and prime lenses resting on dark slate surface",
    features: [
      "Studio-verified bookings with safe locked customer payment",
      "Submit your own price quote & camera/lens gear details",
      "Customer phone numbers kept private until order confirmation",
      "Direct, clear payments sent via UPI or Bank transfer",
      "No spam leads or unpaid trial work",
      "Open to skilled creators across Thane, Murbad, Mumbai & Pune"
    ],
    ctaText: "Join Creator Network",
    ctaLink: "/login?mode=creator"
  }
];

const Services = () => {
  const reduceMotion = useReducedMotion();
  const [services, setServices] = useState(DIVISIONS);
  const [catalogServices, setCatalogServices] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedDivision, setSelectedDivision] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await serviceService.getAllServices({ limit: 100 });
        const list = res?.data?.services;
        if (Array.isArray(list) && list.length > 0) {
          setCatalogServices(list);
          setServices(
            DIVISIONS.map((def) => {
              const apiMatch = list.find(
                (s) => s.name?.toLowerCase() === def.title.toLowerCase() || s._id === def.id
              );
              if (!apiMatch) return def;
              return {
                ...def,
                title: apiMatch.name || def.title,
                description: apiMatch.description || def.description,
                features: apiMatch.features?.length > 0 ? apiMatch.features : def.features
              };
            })
          );
        }
      } catch {
        // Fallback silently to curated local divisions
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    if (!selectedDivision) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedDivision(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDivision]);

  const filteredServices =
    activeFilter === "ALL"
      ? services
      : services.filter((s) => s.pillar === activeFilter);

  const selectedPackages = selectedDivision
    ? catalogServices.filter((s) =>
        selectedDivision.categoryMatch.includes((s.category || "").toLowerCase())
      )
    : [];

  return (
    <div className="pt-[88px] sm:pt-[92px] min-h-screen bg-white dark:bg-[#0E0D0D] text-[#09090B] dark:text-[#F2EDE4] transition-colors duration-300">
      {/* =================================================================== */}
      {/* 1. ATMOSPHERIC CREAONNECT STUDIO HERO                               */}
      {/* =================================================================== */}
      <section className="relative min-h-[340px] sm:min-h-[410px] lg:min-h-[450px] flex items-center justify-center overflow-hidden bg-[#0E0D0D]">
        <Motion.img
          src="/images/service-hero-studio.jpg"
          alt="CREAONNECT cinema camera rig with studio softbox and walnut color-grading workstation framing dark center space"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          initial={reduceMotion ? false : { scale: 1.07, opacity: 0.55 }}
          animate={{ scale: 1, opacity: 0.92 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle Top/Bottom Depth Vignette keeping side studio equipment crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E0D0D]/30 via-transparent to-[#0E0D0D]/30"
        />
        {/* Smooth bottom melt into page background */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/30 to-transparent dark:from-[#0E0D0D] dark:via-[#0E0D0D]/75 dark:to-transparent"
        />

        {/* Centered Editorial Serif Headline & Quiet Subtitle */}
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-3xl mx-auto px-6 py-12 text-center space-y-3"
        >
          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.28em] text-[#A3E635] font-semibold"
          >
            CREAONNECT • STUDIO COMMISSIONS
          </Motion.p>
          <Motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight leading-[1.08] drop-shadow-md"
          >
            Create <span className="italic font-light text-[#A3E635]">&middot;</span> Innovate{" "}
            <span className="italic font-light text-[#A3E635]">&middot;</span> Connect
          </Motion.h1>
          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="text-xs sm:text-sm text-neutral-200 font-light max-w-lg mx-auto leading-relaxed"
          >
            Wedding films, invitation &amp; banner printing, business websites &amp; Google promotion — transparently priced for customers and creators.
          </Motion.p>
        </Motion.div>
      </section>

      {/* =================================================================== */}
      {/* 2. SELECTED COMMISSIONS / DIVISIONS 3-COLUMN GALLERY GRID           */}
      {/* =================================================================== */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20 space-y-7">
        {/* Eyebrow + Subtle Division Filter */}
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] dark:border-white/[0.08] pb-4"
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#4B5563] dark:text-[#8E8A84]">
            Selected Commissions &amp; Divisions
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "ALL", label: "All", count: services.length },
              { id: "CREATE", label: "Create", count: services.filter((s) => s.pillar === "CREATE").length },
              { id: "INNOVATE", label: "Innovate", count: services.filter((s) => s.pillar === "INNOVATE").length },
              { id: "CONNECT", label: "Connect", count: services.filter((s) => s.pillar === "CONNECT").length }
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <Motion.button
                  key={tab.id}
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "text-black font-bold"
                      : "text-[#374151] dark:text-[#9CA3AF] hover:text-black dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-white/[0.05]"
                  }`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="servicesActiveFilterPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#76B900] shadow-md shadow-[#76B900]/20"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} <span className="opacity-65 ml-0.5">{tab.count}</span>
                  </span>
                </Motion.button>
              );
            })}
          </div>
        </Motion.div>

        {/* Clean 3-Column Editorial Photo Cards */}
        <Motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((card, idx) => (
              <Motion.article
                key={card.id}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.5,
                  delay: 0.14 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                onClick={() => setSelectedDivision(card)}
                className="group rounded-xl overflow-hidden bg-[#F7F8FA] dark:bg-[#161515] border border-[#E5E7EB] dark:border-white/[0.06] hover:border-[#76B900]/50 transition-colors duration-300 flex flex-col cursor-pointer"
              >
                {/* Clean Unobstructed HD Photograph */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#12100E]">
                  <img
                    src={card.image}
                    alt={card.imageAlt || card.title}
                    loading={idx < 3 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    style={{ objectPosition: card.objectPosition || "center center" }}
                  />
                </div>

                {/* Quiet Editorial Caption Area */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#76B900] dark:text-[#A3E635] font-semibold">
                        {card.number} &bull; {card.pillar}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-[#6B7280] group-hover:text-[#76B900] dark:group-hover:text-[#A3E635] transition-colors"
                      />
                    </div>

                    <h2 className="font-serif text-lg sm:text-xl font-normal text-[#09090B] dark:text-[#F2EDE4] group-hover:text-[#76B900] dark:group-hover:text-[#A3E635] transition-colors">
                      {card.title}
                    </h2>

                    <p className="text-xs sm:text-[12.5px] text-[#374151] dark:text-[#A39E98] font-light leading-relaxed">
                      {card.poeticSummary}
                    </p>
                  </div>
                </div>
              </Motion.article>
            ))}
          </AnimatePresence>
        </Motion.div>

        {/* =================================================================== */}
        {/* 3. QUIET EDITORIAL FOOTER CTA ("Enquire About Your Day")             */}
        {/* =================================================================== */}
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pt-16 mt-12 border-t border-[#E5E7EB] dark:border-white/[0.08] text-center max-w-xl mx-auto space-y-4"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#09090B] dark:text-[#F2EDE4]">
            Enquire About Your Day
          </h2>
          <p className="text-xs sm:text-sm text-[#374151] dark:text-[#9A9590] font-light leading-relaxed">
            Book transparent photography, printing, or website packages with safe payment protection — or apply to join as a verified creator.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/dashboard?mode=client"
              className="px-6 py-2.5 rounded-xl bg-[#76B900] hover:bg-[#68A500] !text-black text-xs font-extrabold uppercase tracking-wider transition-all !no-underline"
            >
              Book a Service
            </Link>
            <Link
              to="/contact"
              className="px-6 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-white/15 hover:border-[#76B900] text-[#09090B] dark:text-white text-xs font-bold uppercase tracking-wider transition-all !no-underline"
            >
              Contact Studio
            </Link>
            <Link
              to="/login?mode=creator"
              className="px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#76B900] dark:text-[#A3E635] hover:underline !no-underline"
            >
              Join Creator Network &rarr;
            </Link>
          </div>
        </Motion.div>
      </section>

      {/* =================================================================== */}
      {/* 4. DIVISION DETAILS & LIVE PRICING MODAL (ON CARD CLICK)            */}
      {/* =================================================================== */}
      <AnimatePresence>
        {selectedDivision && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedDivision(null);
            }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <Motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-2xl bg-white dark:bg-[#161515] border border-[#E5E7EB] dark:border-white/10 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              {/* Modal Image Header */}
              <div className="relative h-52 sm:h-64 w-full bg-[#12100E] shrink-0">
                <img
                  src={selectedDivision.image}
                  alt={selectedDivision.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: selectedDivision.objectPosition || "center center" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedDivision(null)}
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center border border-white/20"
                  aria-label="Close division details"
                >
                  <X size={17} />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A3E635] font-bold">
                    {selectedDivision.number} &bull; {selectedDivision.pillar}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal mt-0.5">
                    {selectedDivision.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
                <p className="text-sm text-[#374151] dark:text-[#B8B3AD] font-light leading-relaxed">
                  {selectedDivision.description}
                </p>

                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#76B900] dark:text-[#A3E635] font-bold block">
                    Included Capabilities
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#1F2937] dark:text-[#D1CBC3]">
                    {selectedDivision.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-[#76B900] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Studio Master Packages when present */}
                {selectedPackages.length > 0 && selectedDivision.id !== "creator-marketplace" && (
                  <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#76B900] dark:text-[#A3E635] font-bold block">
                      Studio Master Standard Rates
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedPackages.slice(0, 4).map((pkg) => (
                        <div
                          key={pkg._id}
                          className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-black/40 border border-[#E5E7EB] dark:border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-[#09090B] dark:text-white truncate">{pkg.name}</p>
                            <p className="text-[10px] text-[#6B7280] dark:text-[#9CA3AF]">{pkg.duration || "Full Day"}</p>
                          </div>
                          <span className="font-black text-[#76B900] shrink-0">
                            ₹{(pkg.price || 0).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Footer Actions */}
              <div className="px-6 py-4 border-t border-[#E5E7EB] dark:border-white/10 bg-[#FAFAFA] dark:bg-[#111010] flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/918830331309?text=Hi%20CREAONNECT%2C%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(
                      selectedDivision.title
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-white/15 hover:border-[#76B900] text-xs font-bold text-[#09090B] dark:text-white !no-underline"
                  >
                    <MessageCircle size={13} className="text-[#76B900]" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="tel:8830331309"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-white/15 hover:border-[#76B900] text-xs font-bold text-[#09090B] dark:text-white !no-underline"
                  >
                    <Phone size={13} />
                    <span>Call</span>
                  </a>
                </div>

                {selectedDivision.isExternal ? (
                  <a
                    href={selectedDivision.ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#76B900] hover:bg-[#68A500] !text-black text-xs font-black uppercase tracking-wider !no-underline"
                  >
                    {selectedDivision.ctaText}
                  </a>
                ) : (
                  <Link
                    to={selectedDivision.ctaLink}
                    className="px-5 py-2.5 rounded-xl bg-[#76B900] hover:bg-[#68A500] !text-black text-xs font-black uppercase tracking-wider !no-underline"
                  >
                    {selectedDivision.ctaText}
                  </Link>
                )}
              </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Services;
