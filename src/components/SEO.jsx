import { useEffect } from 'react';

export default function SEO({
  title,
  description,
  keywords,
  canonicalPath = '',
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | HAVTREX LLC`
      : 'HAVTREX LLC | Premium American Staffing & Workforce Solutions';
    document.title = fullTitle;

    const setMeta = (name, content, isProperty = false) => {
      if (!content) return;
      const attr = isProperty ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('keywords', keywords);
    setMeta('og:title', fullTitle, true);
    setMeta('og:description', description, true);

    if (canonicalPath !== undefined) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', `${window.location.origin}${canonicalPath}`);
    }
  }, [title, description, keywords, canonicalPath]);

  return null;
}
