import React from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";

const FloatingContactButtons = () => {
  const reduceMotion = useReducedMotion();

  return (
    <aside
      aria-label="Quick contact options"
      className="fixed bottom-5 right-5 z-50 select-none"
    >
      {/* Unified Frosted-Glass Dock with Subtle Attention Glow */}
      <Motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
        animate={
          reduceMotion
            ? { opacity: 1, y: 0, scale: 1 }
            : {
                opacity: 1,
                y: 0,
                scale: 1,
                boxShadow: [
                  "0 12px 34px rgba(0,0,0,0.45), 0 0 0 0px rgba(118,185,0,0.38)",
                  "0 12px 34px rgba(0,0,0,0.45), 0 0 0 7px rgba(118,185,0,0)"
                ]
              }
        }
        transition={
          reduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.45, delay: 0.4 },
                y: { duration: 0.45, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
                boxShadow: { duration: 2.2, repeat: Infinity, ease: "easeOut" }
              }
        }
        className="relative flex flex-col items-center gap-1.5 rounded-full border border-[#76B900]/45 dark:border-[#76B900]/50 bg-white/90 dark:bg-[#101310]/90 p-1.5 backdrop-blur-xl"
      >
        {/* 1. Direct Phone Call (Subtle Breathing Highlight) */}
        <div className="relative group flex items-center">
          <span
            aria-hidden="true"
            className="hidden sm:flex items-center gap-2 absolute right-full mr-3 rounded-full border border-[#76B900]/35 bg-white/95 dark:bg-[#141714]/95 px-3 py-1.5 text-[11px] font-semibold text-neutral-900 dark:text-white shadow-lg backdrop-blur-md whitespace-nowrap opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#76B900]" />
            <span>Call +91 88303 31309</span>
          </span>

          <Motion.a
            href="tel:8830331309"
            aria-label="Call CoreGig at +91 88303 31309"
            animate={reduceMotion ? undefined : { scale: [1, 1.09, 1] }}
            transition={
              reduceMotion
                ? undefined
                : { repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 1.1 }
            }
            whileHover={{ scale: 1.14 }}
            whileTap={{ scale: 0.92 }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#76B900] text-black shadow-md shadow-[#76B900]/30 hover:bg-[#86CF00] transition-colors !no-underline"
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={2.3} />
          </Motion.a>
        </div>

        {/* Hairline Divider */}
        <div
          aria-hidden="true"
          className="h-px w-5 bg-black/10 dark:bg-white/15"
        />

        {/* 2. Official WhatsApp Chat (Alternating Breathing Highlight + Tight Ping) */}
        <div className="relative group flex items-center">
          <span
            aria-hidden="true"
            className="hidden sm:flex items-center gap-2 absolute right-full mr-3 rounded-full border border-[#25D366]/35 bg-white/95 dark:bg-[#141714]/95 px-3 py-1.5 text-[11px] font-semibold text-neutral-900 dark:text-white shadow-lg backdrop-blur-md whitespace-nowrap opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </span>

          <div className="relative">
            {!reduceMotion && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-0.5 rounded-full border border-[#25D366]/70 animate-ping"
              />
            )}
            <Motion.a
              href="https://wa.me/918830331309?text=Hi%20COREGIG%2C%20I%20want%20to%20enquire%20about%20your%20services%20(Photography%2C%20Films%2C%20Design%2C%20Print%20or%20Websites)."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with COREGIG on WhatsApp"
              animate={reduceMotion ? undefined : { scale: [1, 1.09, 1] }}
              transition={
                reduceMotion
                  ? undefined
                  : { repeat: Infinity, duration: 2.2, ease: "easeInOut" }
              }
              whileHover={{ scale: 1.14 }}
              whileTap={{ scale: 0.92 }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-[#25D366]/35 hover:bg-[#20BA5A] transition-colors !no-underline"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-[19px] w-[19px]"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.62.962 3.21 1.488 4.793 1.489 5.485 0 9.948-4.467 9.95-9.953.001-2.657-1.02-5.155-2.877-7.017C16.6 1.81 14.107.784 11.457.784c-5.49 0-9.957 4.469-9.96 9.957-.001 1.796.485 3.548 1.408 5.105L1.874 21.98l6.21-1.626-.037-.02-.02-.012z" />
                <path d="M16.924 13.917c-.295-.148-1.748-.863-2.018-.962-.27-.099-.467-.148-.662.148-.195.297-.759.962-.93.158-.172-.1-.344-.226-.52-.382-.693-.618-1.162-1.38-1.298-1.614-.136-.233-.015-.36.1-.478.105-.107.23-.27.345-.405.115-.135.153-.225.23-.375.075-.15.038-.282-.018-.394-.057-.113-.467-1.127-.64-1.542-.168-.406-.338-.351-.466-.358-.12-.006-.258-.007-.396-.007-.138 0-.363.052-.553.26-.191.208-.728.712-.728 1.734s.744 2.01 1.01 2.37c.265.36 1.463 2.234 3.544 3.132.495.213.882.34 1.182.436.498.158.951.135 1.309.082.399-.058 1.748-.713 1.996-1.402.248-.689.248-1.28.173-1.402-.075-.12-.27-.225-.565-.373z" />
              </svg>
            </Motion.a>
          </div>
        </div>
      </Motion.div>
    </aside>
  );
};

export default FloatingContactButtons;
