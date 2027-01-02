import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Phone, MapPin, Clock, ArrowUpRight, Instagram, Facebook, Linkedin } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  const navigate = useNavigate();

  const handleBookClick = () => {
    if (localStorage.getItem("token") && localStorage.getItem("user")) {
      navigate("/dashboard?mode=client");
    } else {
      navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
    }
  };

  return (
    <footer className="border-t border-[#E5E7EB] dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#090A09] text-[#09090B] dark:text-[#FAF6F0] py-16 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <Logo />
            <p className="text-xs sm:text-sm text-[#374151] dark:text-[#A39E98] leading-relaxed max-w-sm font-light">
              COREGIG brings together 25+ years of photography, framing, and printing experience with custom business websites, Google promotion, and verified local creator shoots.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#76B900]/30 bg-[#76B900]/10 text-[10.5px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5E9400] dark:text-[#8CE000]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#76B900]" />
              <span>Managed Studio &bull; Safe Payments</span>
            </div>

            {/* Official Social Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/coregig_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CoreGig on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-white/[0.04] text-[#374151] dark:text-neutral-300 hover:border-[#76B900] hover:text-[#76B900] transition-colors !no-underline"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61597929249811"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CoreGig on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-white/[0.04] text-[#374151] dark:text-neutral-300 hover:border-[#76B900] hover:text-[#76B900] transition-colors !no-underline"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.linkedin.com/company/coregig/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CoreGig on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-white/[0.04] text-[#374151] dark:text-neutral-300 hover:border-[#76B900] hover:text-[#76B900] transition-colors !no-underline"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Explore Studio */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#5E9400] dark:text-[#76B900]">
              Explore
            </p>
            <nav className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-[#374151] dark:text-[#A39E98]">
              <Link to="/" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Home
              </Link>
              <Link to="/services" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Services &amp; Pricing
              </Link>
              <Link to="/gallery" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Work Portfolio
              </Link>
              <Link to="/about" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                About COREGIG
              </Link>
              <Link to="/contact" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Contact Desk
              </Link>
            </nav>
          </div>

          {/* Platform & Portals */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#5E9400] dark:text-[#76B900]">
              Platform
            </p>
            <nav className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-[#374151] dark:text-[#A39E98]">
              <button
                type="button"
                onClick={handleBookClick}
                className="text-left hover:text-[#5E9400] dark:hover:text-[#76B900] transition-colors cursor-pointer"
              >
                Book a Shoot
              </button>
              <Link to="/dashboard" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Gig Market
              </Link>
              <Link to="/login?mode=creator" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Join Creator Network
              </Link>
              <Link to="/login" className="hover:text-[#09090B] dark:hover:text-white transition-colors !no-underline">
                Account Sign In
              </Link>
            </nav>
          </div>

          {/* Studio HQ Contact */}
          <div className="space-y-3 md:col-span-3">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#5E9400] dark:text-[#76B900]">
              Studio Desk
            </p>
            <div className="space-y-2.5 text-xs sm:text-[13px] text-[#374151] dark:text-[#A39E98] font-light">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin size={14} className="text-[#76B900] shrink-0 mt-0.5" />
                <span>Main bazaar road near bus stand, opposite Saralgaon Police Chowki, Murbad.</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock size={14} className="text-[#76B900] shrink-0" />
                <span>Daily: 9:00 AM &ndash; 8:00 PM</span>
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href="tel:8830331309"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] dark:text-white hover:text-[#76B900] !no-underline"
                >
                  <Phone size={13} className="text-[#76B900]" />
                  <span>+91 88303 31309</span>
                </a>
                <a
                  href="https://wa.me/918830331309?text=Hi%20COREGIG%20Studio%2C%20I%20would%20like%20to%20enquire."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#5E9400] dark:text-[#8CE000] hover:underline !no-underline"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] dark:border-white/[0.08] pt-6 text-xs text-[#374151] dark:text-[#A39E98] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} COREGIG. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <Link to="/privacy-policy" className="hover:text-[#76B900] transition-colors !no-underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#76B900] transition-colors !no-underline">
              Terms
            </Link>
            <Link to="/refund-policy" className="hover:text-[#76B900] transition-colors !no-underline">
              Refund Policy
            </Link>
          </div>
          <p className="font-mono uppercase tracking-[0.22em] text-[#09090B] dark:text-neutral-300 text-[10.5px] font-semibold">
            Create &bull; Innovate &bull; Connect
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
