import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Star, MapPin, X, Quote, ArrowUpRight, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const TESTIMONIALS = [
  {
    id: 1,
    customerName: "Rohini & Sanket",
    weddingDate: "December 2024",
    thumbnail: "/images/wedding-varmala-moment.jpg",
    objectPosition: "center 20%",
    serviceType: "4K Wedding Cinema & Stills",
    deliverables: "Full Wedding Film + Drone Reel + Heirloom Album",
    quote:
      "CREAONNECT captured our traditional rituals and candid family emotions seamlessly. Every frame still brings back exact memories of our mandap evening.",
    rating: 5,
    location: "Murbad, Maharashtra"
  },
  {
    id: 2,
    customerName: "Priya & Rahul",
    weddingDate: "November 2024",
    thumbnail: "/images/prewedding-palace-arch.jpg",
    objectPosition: "center 20%",
    serviceType: "Outdoor Pre-Wedding Shoot",
    deliverables: "Golden Hour Editorial + Save-The-Date Reel",
    quote:
      "From scouting locations to directing comfortable poses, the crew made our pre-wedding film feel natural and cinematic from start to finish.",
    rating: 5,
    location: "Kalyan, Thane"
  },
  {
    id: 3,
    customerName: "Anjali & Vikram",
    weddingDate: "October 2024",
    thumbnail: "/images/wedding-marathi-couple.jpg",
    objectPosition: "center 18%",
    serviceType: "Royal Marathi Wedding Coverage",
    deliverables: "2-Day Multi-Cam Coverage + Traditional Print Set",
    quote:
      "Punctual crew, structured delivery milestones, and stunning color grading. Both families loved the final highlight reel and physical photo albums.",
    rating: 5,
    location: "Karjat, Raigad"
  },
  {
    id: 4,
    customerName: "Sahyadri Foods Pvt. Ltd.",
    weddingDate: "September 2024",
    thumbnail: "/images/pillar-innovate-tech.jpg",
    objectPosition: "center 40%",
    serviceType: "Business Website & Google Maps Setup",
    deliverables: "Mobile Business Website + Google Map Pin + Call Tracking",
    quote:
      "CREAONNECT modernized our digital presence with a fast website and Google local SEO overhaul. Our direct phone leads doubled within eight weeks.",
    rating: 5,
    location: "Badlapur, Thane"
  },
  {
    id: 5,
    customerName: "Sneha & Rohan",
    weddingDate: "August 2024",
    thumbnail: "/images/prewedding-temple-steps.jpg",
    objectPosition: "center 20%",
    serviceType: "Destination Pre-Wedding Series",
    deliverables: "Sunset Cinema Film + 80 Retouched Portraits",
    quote:
      "We booked with clear upfront pricing inside the portal and zero hidden surprises. The aerial sequences look extraordinary on big screens.",
    rating: 5,
    location: "Karjat, Raigad"
  },
  {
    id: 6,
    customerName: "Meera Boutique & Co.",
    weddingDate: "July 2024",
    thumbnail: "/images/service-design-atelier.jpg",
    objectPosition: "center center",
    serviceType: "Identity, Print Foil & Lookbook",
    deliverables: "Brand Packaging + Festival Flex + Studio Stills",
    quote:
      "Getting packaging design, print flex banners, and product shoots under one accountable studio saved our team weeks of vendor coordination.",
    rating: 5,
    location: "Ambernath, Thane"
  },
  {
    id: 7,
    customerName: "Trupti & Suresh",
    weddingDate: "June 2024",
    thumbnail: "/images/marathi-wedding-ritual.jpg",
    objectPosition: "center 20%",
    serviceType: "Candid Portraits & Lagna-Patrika",
    deliverables: "Wedding Coverage + Custom Digital & Print Invites",
    quote:
      "Having both our traditional Marathi Lagna-Patrika invitations and full wedding cinema handled cleanly by one trusted team was effortless.",
    rating: 5,
    location: "Murbad, Maharashtra"
  },
  {
    id: 8,
    customerName: "Kulkarni Heritage Jewels",
    weddingDate: "May 2024",
    thumbnail: "/images/service-reels-cinema.jpg",
    objectPosition: "center top",
    serviceType: "Reels Campaign & Storefront Growth",
    deliverables: "12 Festive Reels + Instagram Growth Creatives",
    quote:
      "Their reel production quality stood out immediately across Thane feeds. Every campaign creative arrived color-calibrated and ready to launch.",
    rating: 5,
    location: "Ulhasnagar, Thane"
  }
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5 text-[#76B900]">
    {[...Array(rating)].map((_, i) => (
      <Star key={i} className="w-3.5 h-3.5 fill-current" />
    ))}
  </div>
);

const VideoTestimonials = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [selectedStory, setSelectedStory] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const duplicated = [...TESTIMONIALS, ...TESTIMONIALS];

  const closeModal = () => setSelectedStory(null);

  const handleBookSimilar = () => {
    setSelectedStory(null);
    if (localStorage.getItem("token") && localStorage.getItem("user")) {
      navigate("/dashboard?mode=client");
    } else {
      navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && selectedStory) closeModal();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedStory]);

  return (
    <section className="py-20 bg-brandBg overflow-hidden relative border-t border-brandBorder/60 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-12 mb-12">
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#5E9400] dark:text-[#76B900]">
            CLIENT STORIES &amp; VERIFIED REVIEWS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brandTextPrimary font-normal leading-tight">
            Trusted by Couples &amp; Growing Businesses
          </h2>
          <p className="text-sm sm:text-base text-brandTextMuted font-light leading-relaxed">
            Real feedback across our wedding films, print commissions, custom websites, and brand campaigns.
          </p>
        </Motion.div>
      </div>

      {/* Seamless Marquee Carousel */}
      <div className="relative w-full">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-brandBg to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-brandBg to-transparent" />

        <div
          className={`marquee-track flex gap-6 ${isPaused ? "paused" : ""}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {duplicated.map((item, index) => (
            <button
              type="button"
              key={`${item.id}-${index}`}
              onClick={() => setSelectedStory(item)}
              className="group text-left flex-shrink-0 w-72 sm:w-80 bg-brandSurface border border-brandBorder rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#76B900]/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121312]">
                <img
                  src={item.thumbnail}
                  alt={item.serviceType}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition || "center 20%" }}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-[#8CE000]">
                  {item.serviceType}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3 w-full">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-base sm:text-lg font-normal text-brandTextPrimary group-hover:text-[#5E9400] dark:group-hover:text-[#76B900] transition-colors leading-tight truncate">
                      {item.customerName}
                    </h3>
                    <StarRating rating={item.rating} />
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-brandTextMuted font-light mt-1">
                    <MapPin className="w-3 h-3 text-[#76B900] shrink-0" />
                    <span className="truncate">{item.location}</span>
                    <span className="mx-1">&bull;</span>
                    <span className="shrink-0">{item.weddingDate}</span>
                  </div>
                </div>

                <p className="text-xs text-brandTextMuted italic font-light leading-relaxed pt-3 border-t border-brandBorder/60 line-clamp-2">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cohesive Portfolio CTA */}
      <div className="text-center mt-12 px-6">
        <Link
          to="/gallery"
          className="px-7 py-3 bg-[#76B900] hover:bg-[#68A500] !text-black text-xs font-extrabold uppercase tracking-[0.18em] transition-all duration-300 shadow-md inline-flex items-center gap-2 rounded-full !no-underline hover:scale-[1.03]"
        >
          <span>Explore Full Portfolio</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Verified Client Story Details Modal */}
      <AnimatePresence>
        {selectedStory && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={closeModal}
          >
            <Motion.div
              initial={reduceMotion ? false : { scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl bg-white dark:bg-[#121312] text-[#09090B] dark:text-[#FAF6F0] rounded-2xl overflow-hidden shadow-2xl border border-[#E5E7EB] dark:border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] w-full bg-black">
                <img
                  src={selectedStory.thumbnail}
                  alt={selectedStory.customerName}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: selectedStory.objectPosition || "center 20%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <button
                  type="button"
                  onClick={closeModal}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black flex items-center justify-center text-white border border-white/20 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8CE000] font-semibold">
                      <Sparkles size={11} /> {selectedStory.serviceType}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                      {selectedStory.customerName}
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-300">
                    {selectedStory.location} &bull; {selectedStory.weddingDate}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <Quote className="w-5 h-5 text-[#76B900] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#27272A] dark:text-neutral-200 italic font-light leading-relaxed">
                    &ldquo;{selectedStory.quote}&rdquo;
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E7EB] dark:border-white/[0.08]">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                      Deliverables Completed
                    </p>
                    <p className="text-xs font-medium text-brandTextPrimary mt-0.5">
                      {selectedStory.deliverables}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookSimilar}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Book Similar Project</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoTestimonials;
