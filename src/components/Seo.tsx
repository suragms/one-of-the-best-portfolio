import { useEffect } from 'react';
import { meta } from '../data/site';

type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>;

export interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string[];
  noIndex?: boolean;
  jsonLd?: JsonLd;
}

const JSON_LD_SCRIPT_ID = 'app-seo-jsonld';

const toAbsoluteUrl = (value?: string) => {
  if (!value) {
    return meta.ogImage;
  }

  if (/^https?:\/\//.test(value)) {
    return value;
  }

  return new URL(value, meta.siteUrl).toString();
};

const upsertMetaTag = (selector: string, attributes: Record<string, string>) => {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
};

const upsertLinkTag = (selector: string, attributes: Record<string, string>) => {
  let element = document.head.querySelector(selector) as HTMLLinkElement | null;

  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
};

const Seo = ({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  keywords,
  noIndex = false,
  jsonLd,
}: SeoProps) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${meta.siteName}` : meta.title;
    const pageDescription = description ?? meta.description;
    const canonical = toAbsoluteUrl(path);
    const socialImage = toAbsoluteUrl(image);
    const keywordContent = (keywords?.length ? keywords : meta.keywords).join(', ');
    const robotsContent = noIndex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large';

    document.title = fullTitle;
    document.documentElement.lang = 'en';

    upsertMetaTag('meta[name="description"]', {
      name: 'description',
      content: pageDescription,
    });
    upsertMetaTag('meta[name="keywords"]', {
      name: 'keywords',
      content: keywordContent,
    });
    upsertMetaTag('meta[name="robots"]', {
      name: 'robots',
      content: robotsContent,
    });
    upsertMetaTag('meta[name="theme-color"]', {
      name: 'theme-color',
      content: '#020617',
    });
    upsertMetaTag('meta[property="og:title"]', {
      property: 'og:title',
      content: fullTitle,
    });
    upsertMetaTag('meta[property="og:description"]', {
      property: 'og:description',
      content: pageDescription,
    });
    upsertMetaTag('meta[property="og:type"]', {
      property: 'og:type',
      content: type,
    });
    upsertMetaTag('meta[property="og:url"]', {
      property: 'og:url',
      content: canonical,
    });
    upsertMetaTag('meta[property="og:image"]', {
      property: 'og:image',
      content: socialImage,
    });
    upsertMetaTag('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: meta.siteName,
    });
    upsertMetaTag('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMetaTag('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: fullTitle,
    });
    upsertMetaTag('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: pageDescription,
    });
    upsertMetaTag('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: socialImage,
    });
    upsertMetaTag('meta[name="twitter:site"]', {
      name: 'twitter:site',
      content: meta.twitterHandle,
    });
    upsertMetaTag('meta[name="twitter:creator"]', {
      name: 'twitter:creator',
      content: meta.twitterHandle,
    });
    upsertLinkTag('link[rel="canonical"]', {
      rel: 'canonical',
      href: canonical,
    });

    const currentScript = document.getElementById(JSON_LD_SCRIPT_ID);
    if (currentScript) {
      currentScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = JSON_LD_SCRIPT_ID;
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [description, image, jsonLd, keywords, noIndex, path, title, type]);

  return null;
};

export default Seo;
