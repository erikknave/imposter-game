import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { UI_STRINGS } from '../constants';
import { Language } from '../types';
import { gamePath, SEO_META, SITE_URL } from './locale';

const languages = Object.values(Language);
const languageNames: Record<Language, string> = {
  en: 'English', sv: 'Svenska', fr: 'Français', es: 'Español',
  de: 'Deutsch', hi: 'हिन्दी', 'zh-CN': '中文', ru: 'Русский',
};
const pages = [
  ['how-to-play', 'How to Play', 'Set up ImposterPlay, pass the phone privately, give clues, and vote. Includes an example round and paper-slip rules.'],
  ['strategies', 'Strategies', 'Give clues that prove you know the word, bluff when you don’t, and make better decisions when it’s time to vote.'],
  ['game-modes', 'Game Modes', 'Compare Imposter Hints and Hard Mode, choose categories, and try three house rules with your group.'],
  ['word-lists', 'Word Lists', 'Host screen-free Imposter rounds with 12 sample words, optional Imposter hints, and advice for making your own packs.'],
  ['faq', 'FAQ', 'Answers about player limits, remote play, word repeats, offline play, and recovering an interrupted round.'],
  ['about', 'About Us', 'Meet the studio behind ImposterPlay and learn how the shared-device game and its guides work.'],
  ['contact', 'Contact', 'Find support information, recover an interrupted round, and prepare useful details for a bug report.'],
  ['privacy', 'Privacy Policy', 'Learn what ImposterPlay stores in your browser and how the public site uses Google services.'],
  ['terms', 'Terms of Service', 'Read the terms for playing ImposterPlay and using its guides and sample word packs.'],
] as const;
const guides = pages.slice(0, 5);
const secondary = pages.slice(5);
const errorPage = ['404', 'Page not found', 'Find the game and player guides.'] as const;
type Page = (typeof pages)[number] | typeof errorPage;

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function nav(items: readonly Page[], label: string, current = '', includeGame = false): string {
  const links = items.map(([slug, title]) =>
    `<a href="/${slug}/"${slug === current ? ' aria-current="page"' : ''}>${title}</a>`
  );
  if (includeGame) links.unshift('<a href="/">Play</a>');
  return `<nav class="site-nav" aria-label="${label}">${links.join(' ')}</nav>`;
}

function metadata(title: string, description: string, path: string, kind: 'website' | 'article' | 'error'): string {
  const url = SITE_URL + path;
  return `<title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${kind === 'error' ? 'noindex, follow' : 'index, follow'}">
  ${kind === 'error' ? '' : `<link rel="canonical" href="${url}">`}
  <meta property="og:type" content="${kind === 'article' ? 'article' : 'website'}">
  <meta property="og:site_name" content="ImposterPlay">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${SITE_URL}/icon-512.png">
  <meta property="og:image:alt" content="ImposterPlay game icon">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:card" content="summary">`;
}

function gameDocument(template: string, language: Language): string {
  const strings = UI_STRINGS[language];
  const info = SEO_META[language];
  const alternates = languages.map(code =>
    `<link rel="alternate" hreflang="${code}" href="${SITE_URL + gamePath(code)}">`
  ).join('\n  ');
  const fallbackRules = [
    [strings.how_step1_title, strings.how_step1_desc],
    [strings.how_step2_title, strings.how_step2_desc],
    [strings.how_step3_title, strings.how_step3_desc],
  ].map(([title, detail]) => `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(detail)}</p>`).join('\n      ');
  const fallbackLanguages = languages.map(code =>
    `<a href="${gamePath(code)}" hreflang="${code}" lang="${code}">${languageNames[code]}</a>`
  ).join(' ');
  return template
    .replace('<html lang="en">', `<html lang="${language}">`)
    .replace(/<!-- game-metadata:start -->[\s\S]*?<!-- game-metadata:end -->/, () =>
      `${metadata(info.title, info.description, gamePath(language), 'website')}
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${SITE_URL}/">`)
    .replace(/<!-- game-content:start -->[\s\S]*?<!-- game-content:end -->/, () => `<noscript>
    <main class="site-content">
      <h1>ImposterPlay</h1>
      ${fallbackRules}
      <p lang="en">Enable JavaScript to deal roles in the browser, or <a href="/how-to-play/">play with paper slips</a>.</p>
      <nav class="site-nav" aria-label="Languages">${fallbackLanguages}</nav>
    </main>
  </noscript>
  <aside class="site-content game-resource" lang="en" aria-labelledby="player-guides">
    <section>
      <h2 id="player-guides">Player guides</h2>
      <p>One device, one secret word, and one player bluffing. Learn to run a round for 3–12 people, find clues that leave room for doubt, or pick a word pack to host with paper slips.</p>
      ${nav(guides, 'Player guides')}
    </section>
  </aside>
  <footer class="site-footer game-resource" lang="en">${nav(secondary, 'Site links')}</footer>`);
}

function articleDocument(root: string, page: Page, styles: string, privacyScript: string): string {
  const [slug, title, description] = page;
  const isError = slug === '404';
  const content = readFileSync(join(root, 'site/content', `${slug}.html`), 'utf8');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${metadata(`${title} | ImposterPlay`, description, isError ? '/404.html' : `/${slug}/`, isError ? 'error' : 'article')}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <meta name="theme-color" content="#4f46e5">
  ${styles}
  ${slug === 'privacy' ? `<script type="module" src="${privacyScript}"></script>` : ''}
</head>
<body class="bg-gradient-mesh text-white min-h-screen">
  <header class="site-header">
    <a href="/">ImposterPlay</a>
    ${nav(guides, 'Player guides', slug, true)}
  </header>
  <main class="site-content">
    <h1>${title}</h1>
    ${content.trim()}
  </main>
  <footer class="site-footer">${nav(secondary, 'Site links', slug)}</footer>
</body>
</html>
`;
}

function sitemap(): string {
  const paths = [...languages.map(gamePath), ...pages.map(([slug]) => `/${slug}/`)];
  const entries = paths.map(path => `  <url><loc>${SITE_URL + path}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function staticPages(): Plugin {
  let root: string;
  let adsEnabled: boolean;
  let isDev: boolean;

  return {
    name: 'imposterplay-static-pages',
    configResolved(config) {
      root = config.root;
      isDev = config.command === 'serve';
      adsEnabled = !isDev && config.mode !== 'review' && config.env.VITE_ADSENSE_CMP_READY === 'true';
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = new URL(request.url || '/', SITE_URL).pathname;
        const page = pages.find(([slug]) => path === `/${slug}/` || path === `/${slug}`);
        if (path !== '/sitemap.xml' && !page) {
          next();
          return;
        }
        response.setHeader('Content-Type', path === '/sitemap.xml' ? 'application/xml; charset=utf-8' : 'text/html; charset=utf-8');
        response.end(page ? articleDocument(root, page, '<link rel="stylesheet" href="/index.css">', '/site/privacy-controls.ts') : sitemap());
      });
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const template = !adsEnabled
          ? html.replace(/<!-- production-ads:start -->[\s\S]*?<!-- production-ads:end -->/, '')
          : html;
        // Keep the template markers for the build hook, which writes all locales
        // using the same final JS and CSS references produced by Vite.
        if (!isDev) return template;
        const path = new URL(context.originalUrl || context.path, SITE_URL).pathname;
        const language = languages.find(code => gamePath(code).replace(/\/$/, '') === path.replace(/\/$/, ''));
        return gameDocument(template, language || Language.EN);
      },
    },
    writeBundle(options, bundle) {
      const out = resolve(root, options.dir || 'dist');
      const template = readFileSync(join(out, 'index.html'), 'utf8');
      const styles = template.match(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)?.join('\n  ');
      const privacyEntry = Object.values(bundle).find(
        item => item.type === 'chunk' && item.isEntry && item.name === 'privacyControls',
      );
      if (!privacyEntry) throw new Error('Missing privacy choices entry');
      const privacyScript = `/${privacyEntry.fileName}`;
      if (!styles || !template.includes('<!-- game-metadata:start -->') || !template.includes('<!-- game-content:start -->')) {
        throw new Error('The Vite game template is missing its stylesheet or static page markers');
      }

      function write(name: string, contents: string): void {
        const file = join(out, name);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, contents);
      }

      for (const language of languages) {
        write(`.${gamePath(language)}index.html`, gameDocument(template, language));
      }
      for (const page of pages) {
        write(`${page[0]}/index.html`, articleDocument(root, page, styles, privacyScript));
      }
      write('404.html', articleDocument(root, errorPage, styles, privacyScript));
      write('sitemap.xml', sitemap());
    },
  };
}
