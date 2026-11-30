import { useEffect } from 'react';

const DEFAULT_TITLE = 'Aerolife Pharma | Official Website';
const DEFAULT_DESC = 'Aerolife Pharma is an Indian pharmaceutical healthcare company providing high-quality tablets, capsules, syrups, pediatric dry syrups, ointments, and nutraceutical formulations compliant with GMP standards.';
const DOMAIN = 'https://aerolifepharma.in';
const DEFAULT_IMAGE = `${DOMAIN}/og-image.jpg`;

/**
 * Enterprise SEO & Social Meta Manager for Aerolife Pharma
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
  const fullTitle = title ? (title.includes('Aerolife') ? title : `${title} | Aerolife Pharma`) : DEFAULT_TITLE;
  const fullDesc = description || DEFAULT_DESC;
  const finalCanonical = canonicalUrl ? (canonicalUrl.startsWith('http') ? canonicalUrl : `${DOMAIN}${canonicalUrl}`) : `${DOMAIN}/`;
  const finalImage = image.startsWith('http') ? image : `${DOMAIN}${image}`;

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
    setMetaTag('property', 'og:site_name', 'Aerolife Pharma');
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

    // 6. Optional Per-Page JSON-LD Structured Data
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
  }, [fullTitle, fullDesc, finalCanonical, finalImage, type, schema]);

  return null;
}
