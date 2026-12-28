import { useEffect } from 'react';
import { Language } from '../types';
import { gamePath, SEO_META, SITE_URL } from '../site/locale';

export function SEO({ language }: { language: Language }) {
  useEffect(() => {
    const { title, description } = SEO_META[language];
    const url = SITE_URL + gamePath(language);

    document.title = title;
    document.documentElement.lang = language;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href = url;
    const metadata = {
      'name="description"': description,
      'property="og:title"': title,
      'property="og:description"': description,
      'property="og:url"': url,
      'name="twitter:title"': title,
      'name="twitter:description"': description,
    };
    for (const [selector, value] of Object.entries(metadata)) {
      document.querySelector<HTMLMetaElement>(`meta[${selector}]`)!.content = value;
    }
  }, [language]);

  return null;
}
