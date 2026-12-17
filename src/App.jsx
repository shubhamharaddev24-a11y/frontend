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

// Sleek and minimal branded emblem pulse for lazy route chunks
const PageLoader = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-brandBg">
    <img
      src="/logo-emblem.png"
      alt="CREAONNECT"
      className="h-9 w-auto animate-pulse object-contain dark:hidden"
    />
    <img
      src="/logo-emblem-dark.png"
      alt="CREAONNECT"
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
    const baseUrl = "https://creaonnect.com";

    switch (pathname) {
      case "/":
        return {
          title: "CREAONNECT | Wedding Photography, Printing & Business Websites in Murbad",
          breadcrumbName: "Home",
          description: "Book wedding photography, 4K pre-wedding films, invitation & flex banner printing, business websites & Google Maps growth in Saralgaon, Murbad & Thane. Backed by Shubham Photos Studio & Vighnahartha Photo Studio.",
          canonical: `${baseUrl}/`,
          keywords: "CREAONNECT, Shubham Photos Studio, Vighnahartha Photo Studio, wedding photography Murbad, photographer in Saralgaon, pre-wedding shoot Thane, invitation printing Murbad, flex banner Saralgaon, business website Kalyan, Google Maps promotion Murbad",
          type: "website",
          extraJsonLd: {
            "@type": "FAQPage",
            "@id": `${baseUrl}/#faq`,
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What services does CREAONNECT provide in Murbad, Saralgaon & Thane?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "CREAONNECT handles wedding photography, 4K pre-wedding and event films, invitation card & flex banner printing, custom business websites, Google Maps business setup, and walk-in studio photo services backed by Shubham Photos Studio and Vighnahartha Photo Studio in Saralgaon, Murbad."
                }
              },
              {
                "@type": "Question",
                "name": "How does CREAONNECT book shoots and manage quality?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Customers submit a service booking on CREAONNECT. Every booking is personally reviewed, priced transparently, and fulfilled either by our own Saralgaon studio team or through carefully selected creators."
                }
              },
              {
                "@type": "Question",
                "name": "Where are CREAONNECT's physical studios located?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Our family partner studios — Shubham Photos Studio and Vighnahartha Photo Studio — are located at Main Bazaar Road, Near Bus Stand, Opposite Saralgaon Police Chowki, Saralgaon, Murbad, Maharashtra 421401."
                }
              },
              {
                "@type": "Question",
                "name": "Can photographers and creatives join CREAONNECT?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Photographers, videographers, editors, and designers can register as creators. Once approved by CREAONNECT, they receive launched shoot opportunities and verified payouts."
                }
              }
            ]
          }
        };

      case "/about":
        return {
          title: "About CREAONNECT — 25+ Years of Studio Craft in Saralgaon & Murbad",
          breadcrumbName: "About Us",
          description: "Discover the 25+ year family heritage behind CREAONNECT, Shubham Photos Studio & Vighnahartha Photo Studio — combining photography, print craft & modern websites.",
          canonical: `${baseUrl}/about`,
          keywords: "About CREAONNECT, Shubham Photos Studio Saralgaon, Vighnahartha Photo Studio Murbad, photography heritage Thane, creative studio Murbad",
          type: "website"
        };

      case "/services":
        return {
          title: "Wedding Photography, Printing, Business Websites & Google Maps Services",
          breadcrumbName: "Services",
          description: "Explore CREAONNECT services: wedding films & pre-weddings, invitation printing & flex banners, business websites, Google Maps ranking, walk-in studio prints & creator commissions across Murbad, Thane & Mumbai.",
          canonical: `${baseUrl}/services`,
          keywords: "wedding photography Murbad, pre-wedding shoot Thane, invitation card printing Saralgaon, flex banner printing Murbad, business website development Thane, Google Maps ranking Murbad",
          type: "website"
        };

      case "/gallery":
        return {
          title: "Portfolio & Wedding Photography Gallery",
          breadcrumbName: "Portfolio",
          description: "Browse real wedding photographs, pre-wedding shoots, 4K film frames, flex designs and digital branding showcases by CREAONNECT in Saralgaon, Murbad & Thane.",
          canonical: `${baseUrl}/gallery`,
          keywords: "wedding photo gallery Murbad, pre-wedding photography portfolio Thane, candid wedding photographer Saralgaon, flex banner samples, CREAONNECT portfolio",
          type: "website",
          extraJsonLd: {
            "@type": "CollectionPage",
            "@id": `${baseUrl}/gallery#collection`,
            "name": "CREAONNECT Wedding Photography & Creative Portfolio",
            "url": `${baseUrl}/gallery`
          }
        };

      case "/contact":
        return {
          title: "Contact Us — Shubham Photos & Vighnahartha Photo Studio, Saralgaon",
          breadcrumbName: "Contact",
          description: "Visit Shubham Photos Studio & Vighnahartha Photo Studio opposite Saralgaon Police Chowki, Murbad (421401), or call/WhatsApp +91 88303 31309 daily 9 AM to 8 PM.",
          canonical: `${baseUrl}/contact`,
          keywords: "contact CREAONNECT Murbad, Shubham Photos Studio phone number, Vighnahartha Photo Studio Saralgaon address, photo studio near Saralgaon bus stand, photographer Murbad contact",
          type: "website"
        };

      case "/login":
        return {
          title: "Sign In",
          description: "Sign in to your CREAONNECT customer, creator, or admin portal.",
          canonical: `${baseUrl}/login`,
          noIndex: true,
          type: "website"
        };

      case "/admin":
      case "/dashboard":
      case "/gigs":
        return {
          title: "CREAONNECT Portal",
          description: "Manage bookings, studio orders, and verified creator opportunities on CREAONNECT.",
          canonical: `${baseUrl}${pathname}`,
          noIndex: true,
          type: "website"
        };

      default:
        return {
          title: "CREAONNECT | Wedding Photography, Film, Print & Websites in Murbad",
          description: "Wedding photography, invitation printing, flex banners, custom business websites & Google Maps growth across Saralgaon, Murbad & Thane.",
          canonical: `${baseUrl}/`,
          keywords: "CREAONNECT, Shubham Photos Studio, Vighnahartha Photo Studio, photography studio Murbad, business websites Thane",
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
