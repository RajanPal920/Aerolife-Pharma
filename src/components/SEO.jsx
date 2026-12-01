import { useEffect } from 'react';

const BRAND_NAME = 'AeroLife Pharma';
const DEFAULT_TITLE = `${BRAND_NAME} | Official Website`;
const DEFAULT_DESC = 'AeroLife Pharma is an Indian pharmaceutical healthcare company providing high-quality tablets, capsules, syrups, pediatric dry syrups, ointments, and nutraceutical formulations compliant with GMP standards.';
const DOMAIN = 'https://aerolifepharma.in';
const DEFAULT_IMAGE = `${DOMAIN}/og-image.jpg`;

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${DOMAIN}/#website`,
  url: `${DOMAIN}/`,
  name: BRAND_NAME,
  alternateName: 'AeroLife',
  description: 'Quality Pharmaceutical Formulations, Healthcare Solutions & Wellness Products',
  publisher: {
    '@id': `${DOMAIN}/#organization`
  },
  inLanguage: 'en-IN'
};

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${DOMAIN}/#organization`,
  name: BRAND_NAME,
  alternateName: 'Aero Life Pharma',
  url: `${DOMAIN}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${DOMAIN}/assets/aerolife-logo.png`,
    caption: `${BRAND_NAME} Logo`
  },
  image: `${DOMAIN}/assets/aerolife-logo.png`,
  description: 'AeroLife Pharma is an established pharmaceutical company in India delivering quality therapeutic formulations across tablets, capsules, syrups, dry syrups, ointments, and nutraceutical care.',
  email: 'aerolife1990@gmail.com',
  telephone: '+91-7045147453',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No. 8, Laxmi Appt., Near Hanuman Mandir, Waliv, Vasai (E)',
    addressLocality: 'Palghar',
    addressRegion: 'Maharashtra',
    postalCode: '401208',
    addressCountry: 'IN'
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-7045147453',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi']
    }
  ]
};

/**
 * Enterprise SEO & Social Meta Manager for AeroLife Pharma
 * Dynamically synchronizes document title, canonical link, open graph, twitter, and schema.
 */
export default function SEO({
  title,
  description,
  canonicalUrl,
  image = DEFAULT_IMAGE,
  type = 'website',
  schema = null
}) {
  const fullTitle = title
    ? /aerolife/i.test(title)
      ? title
      : `${title} | ${BRAND_NAME}`
    : DEFAULT_TITLE;
  const fullDesc = description || DEFAULT_DESC;
  const finalCanonical = canonicalUrl
    ? canonicalUrl.startsWith('http')
      ? canonicalUrl
      : `${DOMAIN}${canonicalUrl}`
    : `${DOMAIN}/`;
  const finalImage = image.startsWith('http') ? image : `${DOMAIN}${image}`;
  const isHomepage = finalCanonical === `${DOMAIN}/`;

  useEffect(() => {
    // 1. Update Document Title
    document.title = fullTitle;

    // Helper to update or create a meta tag
    const setMetaTag = (attribute, key, content) => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', fullDesc);
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 3. Canonical URL
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', finalCanonical);

    // 4. Open Graph Tags
    setMetaTag('property', 'og:site_name', BRAND_NAME);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', fullDesc);
    setMetaTag('property', 'og:url', finalCanonical);
    setMetaTag('property', 'og:image', finalImage);
    setMetaTag('property', 'og:image:secure_url', finalImage);

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', fullDesc);
    setMetaTag('name', 'twitter:image', finalImage);

    // 6. Keep WebSite JSON-LD structured data on the homepage only without duplicating
    const siteSchemaScript = document.getElementById('site-structured-data');
    if (siteSchemaScript) {
      siteSchemaScript.textContent = JSON.stringify(
        {
          '@context': 'https://schema.org',
          '@graph': isHomepage
            ? [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA]
            : [ORGANIZATION_SCHEMA]
        },
        null,
        2
      );
    }

    // 7. Optional Per-Page JSON-LD Structured Data
    const existingSchemaScript = document.getElementById('page-structured-data');
    if (existingSchemaScript) {
      existingSchemaScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'page-structured-data';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup page-specific schema on unmount
      const s = document.getElementById('page-structured-data');
      if (s) s.remove();
    };
  }, [fullTitle, fullDesc, finalCanonical, finalImage, type, schema, isHomepage]);

  return null;
}
