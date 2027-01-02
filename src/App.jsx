import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SEOHead from "./components/SEOHead";
import Starfield from "./components/Starfield";
import FloatingContactButtons from "./components/FloatingContactButtons";
import BrandCurtainReveal from "./components/BrandCurtainReveal";
import ToastContainer from "./components/ToastContainer";
import Lenis from "lenis";
import "./App.css";

// Lazy loaded page components for optimal initial bundle sizes
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));

// Sleek and minimal branded emblem pulse for lazy route chunks
const PageLoader = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-brandBg">
    <img
      src="/logo-emblem.png"
      alt="COREGIG"
      className="h-9 w-auto animate-pulse object-contain dark:hidden"
    />
    <img
      src="/logo-emblem-dark.png"
      alt="COREGIG"
      className="hidden h-9 w-auto animate-pulse object-contain dark:block"
    />
  </div>
);

// Child component that reads browser location and injects the corresponding SEO config
const AppContent = () => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  // Initialize Lenis smooth scroll on mount
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // spring-like deceleration
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false, // Keep default scroll behaviors on touchscreens
      touchMultiplier: 1.5,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    window.lenis = lenis;

    return () => {
      lenis.destroy();
      window.lenis = undefined;
    };
  }, []);

  // Reset scroll position instantly on path transitions
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  const getSEOConfig = (pathname) => {
    const baseUrl = "https://coregig.in";

    switch (pathname) {
      case "/":
        return {
          title: "COREGIG | Book Photography, Print, Design & Web Services",
          breadcrumbName: "Home",
          description: "Book wedding photography, 4K films, graphic design, printing, interior design & business websites on COREGIG — backed by Shubham Photos Studio & Vighnahartha Photo Studio in Murbad.",
          canonical: `${baseUrl}/`,
          keywords: "COREGIG, CoreGig, online service booking marketplace, creator platform, wedding photography Murbad, photographer in Saralgaon, pre-wedding shoot Thane, graphic design, invitation printing Murbad, flex banner Saralgaon, interior design Murbad, business website Kalyan, Google Maps promotion Murbad, Shubham Photos Studio, Vighnahartha Photo Studio",
          type: "website",
          extraJsonLd: {
            "@type": "FAQPage",
            "@id": `${baseUrl}/#faq`,
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is COREGIG and what services can I book?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "COREGIG (coregig.in) is an online service booking marketplace, creator platform, and managed creative studio. Customers can discover and book wedding photography, 4K pre-wedding and event films, reel production, graphic design, invitation card and flex banner printing, interior design, business websites, Google Maps setup, and walk-in studio photo services across Saralgaon, Murbad, Thane, and Mumbai."
                }
              },
              {
                "@type": "Question",
                "name": "How does COREGIG book services and manage quality?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Customers submit a service booking online on COREGIG. Every request is reviewed with transparent pricing and fulfilled either by our own Saralgaon studio team or by verified creators and local service providers."
                }
              },
              {
                "@type": "Question",
                "name": "Where are COREGIG's physical studios located?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Our family partner studios — Shubham Photos Studio and Vighnahartha Photo Studio — are located at Main Bazaar Road, Near Bus Stand, Opposite Saralgaon Police Chowki, Saralgaon, Murbad, Maharashtra 421401."
                }
              },
              {
                "@type": "Question",
                "name": "Can photographers, designers and local service providers join COREGIG?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Photographers, videographers, editors, graphic designers, interior designers, web developers, and local professionals can register on COREGIG to showcase their work, receive customer enquiries and gig opportunities, and earn through verified payouts."
                }
              }
            ]
          }
        };

      case "/about":
        return {
          title: "About COREGIG — 25+ Years of Studio Craft & Marketplace Vision",
          breadcrumbName: "About Us",
          description: "Meet the family heritage behind COREGIG, Shubham Photos Studio & Vighnahartha Photo Studio — evolving 25+ years of photography, print & design into an online service marketplace.",
          canonical: `${baseUrl}/about`,
          keywords: "About COREGIG, CoreGig story, Shubham Photos Studio Saralgaon, Vighnahartha Photo Studio Murbad, creative marketplace Maharashtra, creative studio Murbad",
          type: "website"
        };

      case "/services":
        return {
          title: "Services — Photography, Films, Design, Print, Interiors & Websites",
          breadcrumbName: "Services",
          description: "Explore COREGIG services: wedding photography & 4K films, reels, graphic design, invitation & flex banner printing, interior design, business websites & Google Maps ranking across Murbad, Thane & Mumbai.",
          canonical: `${baseUrl}/services`,
          keywords: "COREGIG services, online service booking Murbad, wedding photography Murbad, pre-wedding shoot Thane, graphic design Saralgaon, invitation card printing, flex banner printing Murbad, interior design Murbad, business website development Thane, Google Maps ranking Murbad",
          type: "website"
        };

      case "/gallery":
        return {
          title: "Portfolio & Wedding Photography Gallery",
          breadcrumbName: "Portfolio",
          description: "Browse real wedding photographs, pre-wedding shoots, 4K film frames, graphic design, flex banners and digital branding work by COREGIG in Saralgaon, Murbad & Thane.",
          canonical: `${baseUrl}/gallery`,
          keywords: "COREGIG portfolio, CoreGig gallery, wedding photo gallery Murbad, pre-wedding photography portfolio Thane, candid wedding photographer Saralgaon, flex banner samples",
          type: "website",
          extraJsonLd: {
            "@type": "CollectionPage",
            "@id": `${baseUrl}/gallery#collection`,
            "name": "COREGIG Creative Portfolio & Photography Gallery",
            "url": `${baseUrl}/gallery`
          }
        };

      case "/contact":
        return {
          title: "Contact Us — Shubham Photos & Vighnahartha Photo Studio, Saralgaon",
          breadcrumbName: "Contact",
          description: "Visit Shubham Photos Studio & Vighnahartha Photo Studio opposite Saralgaon Police Chowki, Murbad (421401), or call/WhatsApp +91 88303 31309 daily 9 AM to 8 PM.",
          canonical: `${baseUrl}/contact`,
          keywords: "contact COREGIG Murbad, Shubham Photos Studio phone number, Vighnahartha Photo Studio Saralgaon address, photo studio near Saralgaon bus stand, photographer Murbad contact",
          type: "website"
        };

      case "/privacy-policy":
        return {
          title: "Privacy Policy | COREGIG",
          breadcrumbName: "Privacy Policy",
          description: "Privacy Policy for CoreGig (coregig.in), explaining how customer, creator, and payment data are protected.",
          canonical: `${baseUrl}/privacy-policy`,
          type: "website"
        };

      case "/terms":
        return {
          title: "Terms & Conditions | COREGIG",
          breadcrumbName: "Terms & Conditions",
          description: "Terms & Conditions governing service bookings, creator participation, and payments on CoreGig (coregig.in).",
          canonical: `${baseUrl}/terms`,
          type: "website"
        };

      case "/refund-policy":
        return {
          title: "Refund & Cancellation Policy | COREGIG",
          breadcrumbName: "Refund Policy",
          description: "Refund and cancellation policy for CoreGig (coregig.in) bookings, Razorpay online payments, and studio orders.",
          canonical: `${baseUrl}/refund-policy`,
          type: "website"
        };

      case "/login":
        return {
          title: "Sign In",
          description: "Sign in to your COREGIG customer, creator, or admin portal.",
          canonical: `${baseUrl}/login`,
          noIndex: true,
          type: "website"
        };

      case "/admin":
      case "/dashboard":
      case "/gigs":
        return {
          title: "COREGIG Portal",
          description: "Manage service bookings, studio orders, and verified creator opportunities on COREGIG.",
          canonical: `${baseUrl}${pathname}`,
          noIndex: true,
          type: "website"
        };

      default:
        return {
          title: "COREGIG | Book Photography, Print, Design & Web Services",
          description: "Online service booking marketplace & creative studio for photography, wedding films, graphic design, printing, interior design, websites & Google Maps growth across Murbad & Thane.",
          canonical: `${baseUrl}/`,
          keywords: "COREGIG, CoreGig, Shubham Photos Studio, Vighnahartha Photo Studio, service marketplace Murbad, photography studio Murbad, business websites Thane",
          type: "website"
        };
    }
  };

  const seoConfig = getSEOConfig(location.pathname);

  const isDashboardRoute = location.pathname.startsWith("/dashboard") || location.pathname.startsWith("/gigs") || location.pathname.startsWith("/admin");

  return (
    <>
      <SEOHead {...seoConfig} noIndex={Boolean(seoConfig.noIndex || isDashboardRoute)} />
      <BrandCurtainReveal disabled={isDashboardRoute || location.pathname === "/login"} />
      <div className="flex min-h-screen flex-col bg-brandBg text-brandTextPrimary">
        {!isDashboardRoute && <Starfield />}
        {!isDashboardRoute && <Header />}
        <main className="flex-1">
          <Motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<Navigate to="/dashboard?mode=admin" replace />} />
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/gigs" element={<UserDashboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </Motion.div>
        </main>
        {!isDashboardRoute && <Footer />}
        {!location.pathname.startsWith("/admin") && !isDashboardRoute && <FloatingContactButtons />}
        <ToastContainer />
      </div>
    </>
  );

};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
