import { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';

interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function buildAbsoluteUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${BUSINESS_INFO.primaryDomain}${cleanPath}`;
}

export function buildDaySpaSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'DaySpa',
    name: BUSINESS_INFO.fullBrandName,
    url: `${BUSINESS_INFO.primaryDomain}/`,
    telephone: BUSINESS_INFO.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3rd Floor, Lake City, TA 04, Samata Nagar, Kapurbawdi Junction',
      addressLocality: 'Thane',
      addressRegion: 'MH',
      postalCode: '400601',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.coordinates.lat,
      longitude: BUSINESS_INFO.coordinates.lng,
    },
    areaServed: ['Kapurbawdi', 'Samata Nagar', 'Lake City', 'Majiwada', 'Thane West', 'Thane'],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function useSeo({ title, description, canonicalPath, ogType = 'website', schema }: SeoConfig) {
  useEffect(() => {
    const canonicalUrl = buildAbsoluteUrl(canonicalPath);
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', BUSINESS_INFO.fullBrandName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const existingScripts = document.querySelectorAll('script[data-royal-seo="true"]');
    existingScripts.forEach((node) => node.remove());

    const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [buildDaySpaSchema()];
    schemas.forEach((item) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-royal-seo', 'true');
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
  }, [title, description, canonicalPath, ogType, schema]);
}
