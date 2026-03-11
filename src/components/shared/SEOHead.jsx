import { useEffect } from 'react';

/**
 * Basic SEO and Head Management Component
 */
export default function SEOHead({ title, description, image, url }) {
  useEffect(() => {
    // Update Title
    document.title = title ? `${title} | Portfolio` : 'Alex Rivera | Senior React Developer';

    // Helper to set meta tags
    const setMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    if (image) {
      setMetaTag('property', 'og:image', image);
      setMetaTag('name', 'twitter:image', image);
    }

    if (url) {
      setMetaTag('property', 'og:url', url);
    }

    // Default OG tags
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    
  }, [title, description, image, url]);

  return null; // This component doesn't render anything visible
}
