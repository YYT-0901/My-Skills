import { en as guideEn } from '../src/guide/en.ts';
import { zh as guideZh } from '../src/guide/zh.ts';
import { loadSkills } from './skills.ts';

export const origin = (process.env.SITE_ORIGIN || 'https://xiaobai-skills.pages.dev').replace(/\/$/, '');

const site = { zh: '小白的技能库', en: "Xiaobai's Skill Library" };

type Metadata = { title: string; description: string };
type Page = { zh: Metadata; en?: Metadata };
export type SeoPages = Record<string, Page>;

/** Build metadata for the homepages and every skill article in both languages. */
export async function loadSeoPages(): Promise<SeoPages> {
  const pages: SeoPages = {
    '/': {
      zh: {
        title: '小白的技能库 · 可下载的 Agent Skills',
        description:
          '小白整理的 Agent Skills 技能库：下载 Spring Boot 单体多模块脚手架、交互动画架构图等可直接使用的技能包，每篇文章讲清楚能力、用法与验收方式。',
      },
      en: {
        title: "Xiaobai's Skill Library · Downloadable Agent Skills",
        description:
          'A library of downloadable Agent Skills by Xiaobai: Spring Boot monolith scaffolding, interactive animated diagrams and more, each with a clear guide to capabilities, usage and verification.',
      },
    },
  };

  for (const [copy, lang] of [[guideZh, 'zh'], [guideEn, 'en']] as const) {
    pages['/guide/'] ??= { zh: { title: '', description: '' } };
    pages['/guide/'][lang] = {
      title: `${copy.seoTitle} · ${site[lang]}`,
      description: copy.seoDescription,
    };
  }

  for (const skill of await loadSkills({ writeZips: false })) {
    const { slug } = skill.meta;
    pages[`/skills/${slug}/`] = {
      zh: {
        title: `${skill.copies.zh.seoTitle} · ${site.zh}`,
        description: skill.copies.zh.seoDescription,
      },
      en: {
        title: `${skill.copies.en.seoTitle} · ${site.en}`,
        description: skill.copies.en.seoDescription,
      },
    };
  }

  return pages;
}

function escapeHtml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function addSeo(html: string, path: string, pages: SeoPages) {
  const key = path.replace(/^\/en(?=\/|$)/, '') || '/';
  const lang: 'zh' | 'en' = path === key ? 'zh' : 'en';
  const page = pages[key];
  const metadata = page?.[lang];
  if (!metadata) throw new Error('Missing SEO metadata for ' + path);

  const { title, description } = metadata;
  const home = origin + (lang === 'en' ? '/en/' : '/');
  const url = origin + path;
  const isArticle = key.startsWith('/skills/') || key === '/guide/';

  const author = { '@type': 'Person', name: lang === 'en' ? 'Xiaobai' : '小白' };
  const website = {
    '@type': 'WebSite',
    '@id': home + '#website',
    name: site[lang],
    url: home,
  };

  const data = isArticle
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': url + '#article',
        headline: title,
        name: title,
        url,
        description,
        inLanguage: lang === 'en' ? 'en' : 'zh-CN',
        author,
        isPartOf: website,
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': url + '#website',
        name: site[lang],
        url,
        description,
        inLanguage: lang === 'en' ? 'en' : 'zh-CN',
        author,
      };

  const alternates = [
    `<link rel="alternate" hreflang="zh-Hans" href="${origin}${key}">`,
    ...(page.en ? [`<link rel="alternate" hreflang="en" href="${origin}${key === '/' ? '/en/' : '/en' + key}">`] : []),
    `<link rel="alternate" hreflang="x-default" href="${origin}${key}">`,
  ];

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternates,
    `<meta property="og:type" content="${isArticle ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${escapeHtml(site[lang])}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta name="twitter:card" content="summary">`,
    `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`,
  ];

  const titleTag = /^( *)<title>.*?<\/title>/m;
  const target = html.replace(/^[ \t]*<meta name="description"[^>]*>\r?\n/m, '');
  if (!titleTag.test(target)) throw new Error('Missing title tag for ' + path);
  return target.replace(titleTag, (_, indent: string) => indent + tags.join('\n' + indent));
}

export function sitemap(paths: ReadonlySet<string>, pages: SeoPages) {
  const entries: string[] = [];
  for (const key of Object.keys(pages)) {
    const page = pages[key];
    const localized = page.en ? [key, key === '/' ? '/en/' : '/en' + key] : [key];
    for (const path of localized) {
      if (!paths.has(path)) throw new Error('Missing published page ' + path);
      entries.push(`  <url><loc>${origin}${path}</loc></url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
}
