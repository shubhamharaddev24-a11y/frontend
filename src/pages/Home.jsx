import React, { useMemo, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import CreaonnectNvidiaHero from "../components/CreaonnectNvidiaHero";
import PhotoCounter from "../components/PhotoCounter";
import VideoTestimonials from "../components/VideoTestimonials";
import ThreePillarsSection from "../components/ThreePillarsSection";
import GSAPStackedCards from "../components/GSAPStackedCards";
import { useContent } from "../contexts/ContentContext";
import {
  Code,
  TrendingUp,
  Camera,
  Palette,
  Laptop,
  MapPin,
  Clock,
  Phone,
  Store
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [activeService, setActiveService] = useState(null);
  const { getSection, formatImageUrl } = useContent();

  const handleBookRoute = () => {
    if (localStorage.getItem("token") && localStorage.getItem("user")) {
      navigate("/dashboard?mode=client");
    } else {
      navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
    }
  };

  const servicesList = useMemo(() => [
    {
      id: "division-web-dev",
      name: "Business Websites & Online Invites",
      points: [
        "Custom mobile-friendly websites for shops, companies & clinics",
        "Fast websites built to bring real customer phone enquiries",
        "Digital wedding invitation web pages with Google Maps & RSVP",
      ],
      mainIcon: Code,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-digital-marketing",
      name: "Google Maps & Social Media Growth",
      points: [
        "Google Business & Map setup so nearby customers find you first",
        "Improve Google search rankings for your local services",
        "Promotional Instagram Reels & YouTube Shorts video shoots",
      ],
      mainIcon: TrendingUp,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-media-studio",
      name: "Wedding Photography & Films",
      points: [
        "4K wedding cinema films, highlights, and candid photography",
        "Sunset outdoor pre-wedding, engagement & family portraits",
        "Instant passport printing, photo scanning & framing in Saralgaon",
      ],
      mainIcon: Camera,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-graphic-design",
      name: "Invitation Cards, Banners & Printing",
      points: [
        "Event hoardings, shop flex boards & campaign banner designs",
        "Traditional Marathi Lagna-Patrika and custom wedding invitation cards",
        "Visiting cards, brochures, menus & shop branding kits",
      ],
      mainIcon: Palette,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-cyber-desk",
      name: "Walk-In Studio Help & Print Desk",
      points: [
        "Professional marriage biodata and job resumes",
        "Student college admissions, applications & online forms",
        "Framed family photos, lamination & everyday document prints",
      ],
      mainIcon: Laptop,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    }
  ], []);

  return (
    <div className="bg-brandBg text-brandTextPrimary font-sans selection:bg-brandAccent/20">
      {/* 1. CREAONNECT NVIDIA-Style Progress Hero (Auto-advancing progress tabs) */}
      <CreaonnectNvidiaHero />

      {/* 2. Studio Philosophy & Heritage Overview */}
      <section className="py-20 md:py-28 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#5E9400] dark:text-[#76B900]">
              CREAONNECT &bull; FOR FAMILIES, BUSINESSES &amp; CREATORS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#09090B] dark:text-[#FAF6F0] leading-tight font-normal">
              Photography, Printing &amp; Business Websites Under One Roof.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#27272A] dark:text-[#A8A39B] font-light leading-relaxed">
              <p>
                Built from 25+ years of trusted studio experience, <strong>CREAONNECT</strong> makes it easy for families to book reliable wedding photography, invitation printing, and framing, while helping shops and businesses grow online with websites and Google Maps promotion.
              </p>
              <p>
                Every order is personally checked by our studio team—so customers enjoy clear pricing with safe payment protection, and verified photographers get genuine local shoot opportunities.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleBookRoute}
                className="px-6 py-2.5 rounded-full bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer"
              >
                Book in Client Portal
              </button>
              <Link
                to="/about"
                className="px-6 py-2.5 rounded-full border border-brandBorder text-brandTextPrimary hover:border-[#76B900] text-xs font-semibold uppercase tracking-wider transition-colors !no-underline"
              >
                Our 25-Year Story
              </Link>
            </div>
          </div>

          {/* Right Column Portrait Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl shadow-xl aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              <img
                src="/images/prewedding-palace-arch.jpg"
                alt="Cinematic pre-wedding shoot under royal palace archways"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[center_15%] brightness-95 hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2.5. The Three Pillars Framework (CREATE • INNOVATE • CONNECT) */}
      <ThreePillarsSection />

      {/* 2.6. CONNECT — The Marketplace Flow (CLIENT → CREAONNECT → TALENT) */}
      {/* <MarketplaceNetworkSection /> */}

      {/* 3. Precious Moments Showcase Grid (Matching Viya Films screenshot 3) */}
      <section className="relative py-16 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[#E0D7CC]/60 dark:border-[#3D342E]/60 overflow-hidden">
                {/* Editorial Text Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#B8ABA0] font-light leading-relaxed">
            From the first look to the final dance, every moment is a piece of a beautiful journey.
          </p>
          <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#B8ABA0] font-light">
            These chapters deserve to be remembered just as they felt.
          </p>
          <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-[#1A1A1A] dark:text-[#F2EDE4] font-medium pt-2">
            We preserve the spirit of your celebration, transforming transient moments into an heirloom archive.
          </h3>
        </div>

        {/* 3 Vertical Portrait Grid (Matching Viya Films couple portrait set) */}
        {(() => {
          const defaultPortraits = [
            {
              imageUrl: "/images/prewedding-temple-steps.jpg",
              objectPosition: "center 20%",
              title: "Groom and bride standing together at twilight stone steps"
            },
            {
              imageUrl: "/images/wedding-marathi-couple.jpg",
              objectPosition: "center 18%",
              title: "Intimate Marathi bridal portrait in golden-hour light"
            },
            {
              imageUrl: "/images/marathi-wedding-ritual.jpg",
              objectPosition: "center 20%",
              title: "Sacred wedding ceremony documentation in natural warm light"
            }
          ];

          const showcaseData = getSection("home_showcase_portraits", { items: defaultPortraits });
          const showcaseItems = (showcaseData.items && showcaseData.items.length > 0)
            ? showcaseData.items
            : defaultPortraits;

          return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {showcaseItems.slice(0, 3).map((item, idx) => (
                <div
                  key={item.id || item.imageUrl || idx}
                  className="overflow-hidden rounded-lg shadow-md aspect-[3/4] group bg-[#FAF6F0] dark:bg-[#221C19]"
                >
                  <img
                    src={formatImageUrl(item.imageUrl || item.url)}
                    alt={item.title || item.alt || "Feature Portrait"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: item.objectPosition || item.pos || "center 20%" }}
                  />
                </div>
              ))}
            </div>
          );
        })()}
      </section>

      {/* 4. Full-Width B&W Banner with Centered Quote Overlay (Matching Viya Films screenshot) */}
      <section className="w-full relative h-screen min-h-[600px] overflow-hidden bg-black flex items-end justify-center">
        <img
          src="/images/bw-couple-sunburst-banner.jpg"
          alt="Cinematic B&W sunburst couple pre-wedding portrait banner"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[center_30%] brightness-100"
        />
        {/* Soft luxury dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />

        {/* Centered Quote Overlay Text (Floating over the image) */}
        <div className="absolute bottom-16 sm:bottom-24 inset-x-0 z-10 max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed drop-shadow-md">
            Time moves forward, but a photograph lets you pause. We build a bridge back to the true emotions of your most treasured day.
          </p>
          <p className="text-xs uppercase tracking-[0.35em] font-sans text-white/80 pt-2">
            CREAONNECT STUDIOS & FILMS
          </p>
        </div>
      </section>

      {/* 5. Signature White Navigation Cards (Matching Viya Films screenshot 5) */}
      <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "ABOUT",
              subtitle: "LEARN OUR STORY",
              link: "/about"
            },
            {
              title: "PORTFOLIO",
              subtitle: "VIEW THE GALLERY",
              link: "/gallery"
            },
            {
              title: "CONTACT",
              subtitle: "CONNECT WITH US",
              link: "/contact"
            }
          ].map((card) => (
            <Link
              key={card.title}
              to={card.link}
              className="bg-brandSurface p-10 sm:p-14 rounded-2xl border border-brandBorder flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1 !no-underline"
            >
              <h4 className="font-sans text-lg sm:text-xl font-medium tracking-[0.25em] text-brandTextPrimary uppercase group-hover:text-brandAccent transition-colors">
                {card.title}
              </h4>
              <p className="text-[10px] sm:text-xs font-sans uppercase tracking-[0.2em] text-brandTextMuted mt-3">
                {card.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Company Divisions & Services Showcase (14. GSAP Stacked Cards Animation) */}
      <GSAPStackedCards
        services={servicesList}
        onSelectService={(service) => setActiveService(service)}
      />

      {/* 7. Counter Section */}
      <PhotoCounter />

      {/* 8. Video Testimonials */}
      <VideoTestimonials />

      {/* 9. Our Local Studios in Saralgaon (Cross-Promoting Both Shops + CREAONNECT) */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="group relative rounded-2xl border border-[#E5E7EB] dark:border-white/[0.1] bg-brandSurface shadow-xl transition-all duration-500 hover:border-[#76B900]/55 overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#76B900] to-transparent opacity-80" />

          <div className="relative p-7 sm:p-11 space-y-8">
            {/* Top Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#5E9400] dark:text-[#76B900] flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#76B900]" />
                  OUR SARALGAON STUDIOS &bull; BACKED BY REAL LOCAL SHOPS
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-brandTextPrimary font-normal">
                  Visit Our Two Trusted Studios in Saralgaon
                </h3>
                <p className="text-sm text-brandTextMuted leading-relaxed font-light">
                  CREAONNECT is powered on the ground by our two physical creative studios in Saralgaon, Murbad—serving walk-in customers for urgent prints, frames, and event bookings while coordinating online studio projects.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleBookRoute}
                  className="px-7 py-3 bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold uppercase tracking-[0.16em] text-center rounded-full shadow-md hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
                >
                  Book Online in Portal
                </button>
                <Link
                  to="/contact"
                  className="px-7 py-3 border border-brandBorder !text-brandTextPrimary text-xs font-bold uppercase tracking-[0.16em] text-center rounded-full hover:border-[#76B900] hover:!text-[#76B900] transition-all !no-underline inline-block"
                >
                  Studio Map &amp; Details
                </Link>
              </div>
            </div>

            {/* Side-by-Side Advertisement Cards for Both Local Shops */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Shop 1: Shubham Photos Studio */}
              <div className="rounded-xl border border-[#E5E7EB] dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#121312] p-6 space-y-3 hover:border-[#76B900]/50 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#76B900]/12 border border-[#76B900]/25 text-[10px] font-mono font-bold uppercase tracking-wider text-[#5E9400] dark:text-[#8CE000]">
                    <Store size={12} />
                    <span>Studio 01 &bull; Saralgaon</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brandTextMuted">
                    Murbad
                  </span>
                </div>
                <h4 className="font-serif text-xl sm:text-2xl text-brandTextPrimary font-normal">
                  Shubham Photos Studio
                </h4>
                <p className="text-xs sm:text-[13px] text-brandTextMuted font-light leading-relaxed">
                  4K wedding cinema, pre-wedding shoots, heirloom photo albums, Marathi Lagna-Patrika, studio framing, instant passport photos &amp; web/digital consultations.
                </p>
                <p className="flex items-start gap-1.5 text-xs text-brandTextPrimary font-medium pt-1">
                  <MapPin size={14} className="text-[#76B900] shrink-0 mt-0.5" />
                  <span>Main Bazaar Road, Near Bus Stand, Opp. Saralgaon Police Chowki</span>
                </p>
              </div>

              {/* Shop 2: Vighnahartha Photo Studio */}
              <div className="rounded-xl border border-[#E5E7EB] dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#121312] p-6 space-y-3 hover:border-[#76B900]/50 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#76B900]/12 border border-[#76B900]/25 text-[10px] font-mono font-bold uppercase tracking-wider text-[#5E9400] dark:text-[#8CE000]">
                    <Store size={12} />
                    <span>Studio 02 &bull; Saralgaon</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brandTextMuted">
                    Murbad
                  </span>
                </div>
                <h4 className="font-serif text-xl sm:text-2xl text-brandTextPrimary font-normal">
                  Vighnahartha Photo Studio
                </h4>
                <p className="text-xs sm:text-[13px] text-brandTextMuted font-light leading-relaxed">
                  Walk-in studio portraits, family &amp; ceremony photography, urgent document printing, flex &amp; event banner designs, photo restoration &amp; Cyber Desk services.
                </p>
                <p className="flex items-start gap-1.5 text-xs text-brandTextPrimary font-medium pt-1">
                  <MapPin size={14} className="text-[#76B900] shrink-0 mt-0.5" />
                  <span>Saralgaon Market Center, Tal. Murbad, Dist. Thane</span>
                </p>
              </div>
            </div>

            {/* Unified Hours & Direct Studio Contact Strip */}
            <div className="pt-4 border-t border-[#E5E7EB] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-brandTextMuted">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#76B900]" />
                  <span>Open Daily: <strong className="text-brandTextPrimary font-medium">9:00 AM &ndash; 8:00 PM</strong></span>
                </span>
                <a
                  href="tel:8830331309"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#5E9400] dark:text-[#8CE000] hover:underline !no-underline"
                >
                  <Phone size={13} />
                  <span>+91 88303 31309 (Both Studios &amp; CREAONNECT Desk)</span>
                </a>
              </div>
              <span className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-brandTextMuted">
                Walk-In Welcome &bull; Safe Online Bookings Open
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Morphing Detail Modal for Services */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setActiveService(null)} />
            <Motion.div
              layoutId={`service-card-${activeService.name}`}
              className="relative w-full max-w-lg rounded-2xl border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-[#121312] p-8 shadow-2xl z-10 text-[#09090B] dark:text-[#FAF6F0]"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-neutral-500 cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-normal text-[#09090B] dark:text-[#FAF6F0]">
                  {activeService.name}
                </h3>
                <hr className="border-[#E5E7EB] dark:border-white/10" />
                <ul className="space-y-3 text-sm text-[#374151] dark:text-[#A8A39B]">
                  {activeService.points.map((pt, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-[#76B900] font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveService(null);
                      handleBookRoute();
                    }}
                    className="flex-1 py-3 rounded-full bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold uppercase tracking-wider text-center cursor-pointer"
                  >
                    Book This Division
                  </button>
                  <Link
                    to="/services"
                    className="px-5 py-3 rounded-full border border-[#E5E7EB] dark:border-white/15 text-xs font-bold uppercase tracking-wider text-center !no-underline text-brandTextPrimary hover:border-[#76B900]"
                  >
                    Pricing
                  </Link>
                </div>
              </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
