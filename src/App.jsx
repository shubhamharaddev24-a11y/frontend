import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SEOHead from "./components/SEOHead";
import Starfield from "./components/Starfield";
import FloatingContactButtons from "./components/FloatingContactButtons";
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

// Sleek and premium visual loader for dynamic page transition states
const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-brandBg">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-brandAccent border-t-transparent shadow-sm"></div>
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
          title: "CREAONNECT | Wedding Photography, Printing & Business Websites",
          description: "CREAONNECT offers wedding photography & 4K films, invitation cards & banners, business websites, Google Map promotion, and verified creator shoot opportunities.",
          canonical: baseUrl,
          keywords: "creaonnect, create innovate connect, business website Murbad, Google Maps promotion Thane, wedding photography Saralgaon, Shubham Photos Studio, Vighnahartha Photo Studio",
          type: "website"
        };

      case "/about":
        return {
          title: "About Us | CREAONNECT Three Pillars",
          description: "Learn how CREAONNECT combines professional software development, local search engine optimization, and timeless cinematic photography.",
          canonical: `${baseUrl}/about`,
          keywords: "about creaonnect, create innovate connect, web agency Murbad, digital solutions company",
          type: "website"
        };

      case "/services":
        return {
          title: "Photography, Printing, Websites & Google Growth Services",
          description: "Explore our services: wedding films & pre-weddings, invitation printing & flex banners, business websites, Google promotion, walk-in studio help, and verified creator work.",
          canonical: `${baseUrl}/services`,
          keywords: "business website development, Google Maps ranking, wedding photographer Murbad, banner printing, Saralgaon photo studio",
          type: "website"
        };

      case "/gallery":
        return {
          title: "Our Work Portfolio & Cinematic Gallery",
          description: "Browse our projects including custom corporate web portals, local business marketing creatives, and professional wedding photography/cinematography.",
          canonical: `${baseUrl}/gallery`,
          keywords: "web portfolio, design gallery, wedding photo gallery Murbad, cinematic video highlights",
          type: "website"
        };

      case "/contact":
        return {
          title: "Contact Us - Visit Our Saralgaon Studios or Message Us",
          description: "Visit Shubham Photos Studio & Vighnahartha Photo Studio in Saralgaon, Murbad, or message us for photography, printing, business websites, or creator enquiries.",
          canonical: `${baseUrl}/contact`,
          keywords: "contact CREAONNECT Murbad, Shubham Photos Studio, Vighnahartha Photo Studio, Saralgaon phone number",
          type: "website"
        };

      case "/login":
        return {
          title: "Admin Portal Sign-In",
          description: "Log in to the administrative panel to manage client leads, gallery media, and bookings.",
          canonical: `${baseUrl}/login`,
          keywords: "admin login, shubham media admin panel",
          type: "website"
        };

      case "/admin":
        return {
          title: "Control Panel & Management Dashboard",
          description: "Dashboard to view and manage service inquiries, bookings, customer leads, and gallery updates.",
          canonical: `${baseUrl}/admin`,
          keywords: "admin dashboard, lead management, booking dashboard",
          type: "website"
        };

      case "/dashboard":
      case "/gigs":
        return {
          title: "Marketplace Gig Dashboard & Creator Earnings | CREAONNECT",
          description: "Browse live photoshoot gig orders with countdown expiry, earn money as a creator, or post custom creative orders.",
          canonical: `${baseUrl}/dashboard`,
          keywords: "photography gigs, earn money photographer, photoshoot booking marketplace, pre-wedding shoot gigs",
          type: "website"
        };

      default:
        return {
          title: "CREAONNECT Photography, Printing & Digital Studio",
          description: "Creative photography, invitation printing, custom business websites, and Google Map growth across Saralgaon, Murbad & Thane.",
          canonical: baseUrl,
          keywords: "digital solutions, business websites, photography studio, marketing Thane",
          type: "website"
        };
    }
  };

  const seoConfig = getSEOConfig(location.pathname);

  const isDashboardRoute = location.pathname.startsWith("/dashboard") || location.pathname.startsWith("/gigs") || location.pathname.startsWith("/admin");

  return (
    <>
      <SEOHead {...seoConfig} />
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
