import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://coregig.in';
const BRAND_NAME = 'COREGIG';
const DEFAULT_TITLE = 'COREGIG | Book Photography, Print, Design & Web Services';
const DEFAULT_DESCRIPTION =
  'Book wedding photography, 4K films, printing, interior design & business websites on COREGIG — your local service marketplace in Murbad, Thane & Mumbai.';
const DEFAULT_KEYWORDS =
  'COREGIG, CoreGig, online service booking marketplace, creator platform Maharashtra, wedding photography Murbad, photographer in Saralgaon, pre-wedding shoot Thane, graphic design, flex banner printing Murbad, wedding invitation printing, interior design Murbad, business website Kalyan, Google Maps promotion, Shubham Photos Studio, Vighnahartha Photo Studio';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-wedding-cinematic.jpg`;

const CORE_GRAPH_ENTITIES = [
  {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    alternateName: ['CoreGig', 'Shubham Photos Studio', 'Vighnahartha Photo Studio'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo-emblem.png`,
    },
    description: DEFAULT_DESCRIPTION,
    telephone: '+91-88303-31309',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-88303-31309',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Marathi', 'Hindi'],
    },
    sameAs: ['https://wa.me/918830331309'],
  },
  {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND_NAME,
    description: 'Create • Innovate • Connect — Online Service Booking Marketplace, Creator Platform & Managed Creative Studio',
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` },
  },
  {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'COREGIG — Service Booking Marketplace & Creative Studio',
    alternateName: ['CoreGig', 'Shubham Photos Studio', 'Vighnahartha Photo Studio'],
    url: SITE_URL,
    image: [DEFAULT_IMAGE, `${SITE_URL}/logo-emblem.png`],
    description: DEFAULT_DESCRIPTION,
    telephone: '+91-88303-31309',
    priceRange: '₹₹',
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Main Bazaar Road, Near Bus Stand, Opposite Saralgaon Police Chowki, Saralgaon',
      addressLocality: 'Murbad',
      addressRegion: 'Maharashtra',
      postalCode: '421401',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.285938,
      longitude: 73.492346,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Saralgaon, Maharashtra' },
      { '@type': 'City', name: 'Murbad' },
      { '@type': 'City', name: 'Thane' },
      { '@type': 'City', name: 'Kalyan' },
      { '@type': 'City', name: 'Karjat' },
      { '@type': 'City', name: 'Badlapur' },
      { '@type': 'City', name: 'Ambernath' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'COREGIG Studio & Digital Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Wedding Photography & 4K Cinematic Films',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pre-Wedding Couple Shoots & Portrait Photography',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Graphic Design, Wedding Invitation Cards & Flex Banner Printing',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Interior Design & Space Execution',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Business Websites & Digital Portfolios',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Google Maps Business Setup & Local Promotion',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Walk-In Photo Prints & Local Studio Services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Online Service Booking & Verified Creator Marketplace',
          },
        },
      ],
    },
  },
  {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#shubham-photos-studio`,
    name: 'Shubham Photos Studio',
    url: `${SITE_URL}/contact`,
    telephone: '+91-88303-31309',
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Main Bazaar Road, Near Bus Stand, Opposite Saralgaon Police Chowki, Saralgaon',
      addressLocality: 'Murbad',
      addressRegion: 'Maharashtra',
      postalCode: '421401',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.285938,
      longitude: 73.492346,
    },
  },
  {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#vighnahartha-photo-studio`,
    name: 'Vighnahartha Photo Studio',
    url: `${SITE_URL}/contact`,
    telephone: '+91-88303-31309',
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Main Bazaar Road, Near Bus Stand, Saralgaon',
      addressLocality: 'Murbad',
      addressRegion: 'Maharashtra',
      postalCode: '421401',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.285938,
      longitude: 73.492346,
    },
  },
];

const buildBreadcrumb = (canonicalUrl, pageLabel) => {
  const cleanUrl = canonicalUrl.replace(/\/+$/, '');
  const homeUrl = SITE_URL;

  if (!cleanUrl || cleanUrl === homeUrl) {
    return null;
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageLabel,
        item: canonicalUrl,
      },
    ],
  };
};

const SEOHead = ({
  title,
  breadcrumbName,
  description,
  canonical,
  type = 'website',
  image,
  keywords,
  noIndex = false,
  extraJsonLd,
  jsonLd,
}) => {
  const fullTitle = title
    ? title.includes(BRAND_NAME)
      ? title
      : `${title} | ${BRAND_NAME}`
    : DEFAULT_TITLE;

  const metaDescription = description || DEFAULT_DESCRIPTION;
  const metaKeywords = keywords || DEFAULT_KEYWORDS;
  const canonicalUrl = canonical || `${SITE_URL}/`;
  const metaImage = image || DEFAULT_IMAGE;
  const robotsContent = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const breadcrumbNode = !noIndex
    ? buildBreadcrumb(canonicalUrl, breadcrumbName || title || 'Page')
    : null;

  const webPageNode = !noIndex
    ? {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: fullTitle,
        description: metaDescription,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#localbusiness` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: metaImage,
        },
      }
    : null;

  const extraNodes = Array.isArray(extraJsonLd)
    ? extraJsonLd
    : extraJsonLd
      ? [extraJsonLd]
      : [];

  const structuredData =
    jsonLd ||
    (noIndex
      ? null
      : {
          '@context': 'https://schema.org',
          '@graph': [
            ...CORE_GRAPH_ENTITIES,
            webPageNode,
            ...(breadcrumbNode ? [breadcrumbNode] : []),
            ...extraNodes,
          ].filter(Boolean),
        });

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {!noIndex && <meta name="keywords" content={metaKeywords} />}
      <meta name="author" content="COREGIG — Shubham Photos Studio & Vighnahartha Photo Studio" />
      <meta name="robots" content={robotsContent} />

      <link rel="canonical" href={canonicalUrl} />
      {!noIndex && <link rel="alternate" hrefLang="en-IN" href={canonicalUrl} />}
      {!noIndex && <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />}

      {/* Open Graph / WhatsApp / Facebook */}
      <meta property="og:site_name" content={BRAND_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:image:alt" content={fullTitle} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* Verified Local Geo Signals (Saralgaon, Murbad, Maharashtra) */}
      <meta name="geo.region" content="IN-MH" />
      <meta name="geo.placename" content="Saralgaon, Murbad, Thane, Maharashtra" />
      <meta name="geo.position" content="19.285938;73.492346" />
      <meta name="ICBM" content="19.285938, 73.492346" />

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
};

export default SEOHead;
  