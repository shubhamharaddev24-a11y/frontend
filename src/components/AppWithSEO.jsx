
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SEOHead from "./SEOHead";
import Header from "./Header";
import Footer from "./Footer";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Gallery from "../pages/Gallery";
import Contact from "../pages/Contact";

const SITE_URL = "https://coregig.in";

const SEO_CONFIG = {
  "/": {
    title: "COREGIG | Book Photography, Printing, Design & Web Services",
    description:
      "Discover and book professional services on COREGIG. Explore wedding photography, videography, printing, graphic design, interior design, website development and digital marketing across Murbad, Thane and Mumbai.",
    breadcrumbName: "Home",
    canonical: `${SITE_URL}/`,
    type: "website",
  },

  "/about": {
    title: "About COREGIG | Our Story & Services",
    description:
      "Learn about COREGIG, an online service booking platform connecting customers with photography, videography, printing, design, website development and other professional services.",
    breadcrumbName: "About",
    canonical: `${SITE_URL}/about`,
    type: "website",
  },

  "/services": {
    title: "Our Services | Photography, Design, Printing & More | COREGIG",
    description:
      "Explore services on COREGIG, including wedding photography, pre-wedding shoots, videography, graphic design, invitation printing, flex banners, interior design, websites and digital marketing.",
    breadcrumbName: "Services",
    canonical: `${SITE_URL}/services`,
    type: "website",
  },

  "/gallery": {
    title: "Photography, Design & Creative Portfolio | COREGIG",
    description:
      "Explore COREGIG's creative portfolio featuring wedding photography, cinematic films, graphic design, printing, digital projects and creative work.",
    breadcrumbName: "Gallery",
    canonical: `${SITE_URL}/gallery`,
    type: "website",
  },

  "/contact": {
    title: "Contact COREGIG | Book Professional Services",
    description:
      "Contact COREGIG to enquire about photography, videography, printing, graphic design, website development and other professional services. Call or connect with us on WhatsApp.",
    breadcrumbName: "Contact",
    canonical: `${SITE_URL}/contact`,
    type: "website",
  },
};

const AppWithSEO = () => {
  const location = useLocation();

  const seoConfig =
    SEO_CONFIG[location.pathname] || {
      title: "COREGIG | Book Professional Services",
      description:
        "Discover professional photography, design, printing, website and creative services on COREGIG.",
      canonical: `${SITE_URL}/`,
      noIndex: true,
    };

  return (
    <>
      <SEOHead {...seoConfig} />

      <div className="flex min-h-screen flex-col bg-brandBg text-brandTextPrimary">
        <Header />

        <main className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AppWithSEO;
