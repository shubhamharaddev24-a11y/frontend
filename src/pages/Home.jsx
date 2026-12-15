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
  Laptop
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
      name: "Web Development Division",
      points: [
        "Custom Full-Stack web applications (MERN)",
        "Corporate portfolio websites & high-converting landing pages",
        "Digital wedding invitation sites with RSVP and maps",
      ],
      mainIcon: Code,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-digital-marketing",
      name: "Digital Marketing & SEO",
      points: [
        "Google Business Profile optimization and local map ranking",
        "On-page & Off-page SEO to drive organic Google search traffic",
        "Social media growth & production (Instagram Reels & YouTube)",
      ],
      mainIcon: TrendingUp,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-media-studio",
      name: "Media Division (CREAONNECT Studio)",
      points: [
        "Cinematic wedding films, trailers, and traditional photography",
        "Scenic sunset outdoor pre-wedding & baby portraits",
        "Instant passport printing, photo scanning & framing in Murbad",
      ],
      mainIcon: Camera,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-graphic-design",
      name: "Graphic Design & Branding",
      points: [
        "Political campaign banners, rally posters & flex designs",
        "Marathi Lagna-Patrika and event cards (traditional & modern)",
        "Visiting cards, brochures, and corporate brand designs",
      ],
      mainIcon: Palette,
      themeColor: "#76B900",
      shadowColor: "rgba(118, 185, 0, 0.2)"
    },
    {
      id: "division-cyber-desk",
      name: "Cyber Desk & Print Services",
      points: [
        "Professional biodata and marriage resume creation",
        "Student CV/resumes and online job applications",
        "Archival photo prints, framing, and document assistance",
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
              CREAONNECT &bull; MANAGED STUDIO &amp; DIGITAL HOUSE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#09090B] dark:text-[#FAF6F0] leading-tight font-normal">
              Where timeless visual storytelling meets modern digital engineering.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#27272A] dark:text-[#A8A39B] font-light leading-relaxed">
              <p>
                Built from 25+ years of trusted studio craft, <strong>CREAONNECT</strong> preserves life&rsquo;s milestone celebrations through 4K wedding cinematography and portraiture while building fast MERN web platforms, print branding, and search growth for modern businesses.
              </p>
              <p>
                Every booking is vetted and coordinated by our core studio team—combining in-house precision with verified specialist creators backed by milestone escrow protection.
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
              imageUrl: "/images/wedding-marathi-couple.png",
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
          src="/images/bw-couple-sunburst-banner.png"
          alt="Cinematic B&W sunburst couple pre-wedding portrait banner"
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

      {/* 9. Contact / Visit Studio Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="group relative rounded-2xl border border-[#E5E7EB] dark:border-white/[0.1] bg-brandSurface shadow-xl transition-all duration-500 hover:border-[#76B900]/55 overflow-hidden">
          <div className="relative p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#76B900] to-transparent opacity-80" />

            <div className="space-y-4 relative z-10">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#5E9400] dark:text-[#76B900] flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-[#76B900]" />
                Visit Our Studio Desk
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-brandTextPrimary font-normal">
                CREAONNECT Studio &amp; Digital Center
              </h3>
              <p className="text-sm text-brandTextMuted leading-relaxed font-light">
                Main bazaar road near bus stand, opposite Saralgaon Police Chowki, Murbad. Open daily from 9:00 AM &ndash; 8:00 PM for studio bookings, digital services, and custom project consultations.
              </p>
              <p className="text-sm font-medium text-brandTextPrimary">
                Phone / WhatsApp:{" "}
                <span className="font-semibold text-[#5E9400] dark:text-[#76B900]">+91 88303 31309</span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-end relative z-10">
              <button
                type="button"
                onClick={handleBookRoute}
                className="px-8 py-3.5 bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold uppercase tracking-[0.18em] text-center rounded-full shadow-md hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
              >
                Book in Client Portal
              </button>
              <Link
                to="/contact"
                className="px-8 py-3.5 border border-brandBorder !text-brandTextPrimary text-xs font-bold uppercase tracking-[0.18em] text-center rounded-full hover:border-[#76B900] hover:!text-[#76B900] transition-all !no-underline inline-block"
              >
                Studio Contact Details
              </Link>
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
