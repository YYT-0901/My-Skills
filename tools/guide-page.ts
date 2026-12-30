import type { GuideCopy } from './guide-types.ts';
import type { Locale } from './skill-types.ts';
import { codeBlock, escapeHtml, icons, inline, table } from './article.ts';

const repository = 'https://github.com/YYT-0901/My-Skills';

type RelatedSkill = {
  title: string;
  href: string;
  label: string;
};

export function renderGuidePage(copy: GuideCopy, locale: Locale, skills: RelatedSkill[]) {
  const en = locale === 'en';
  const ui = copy.ui;
  const root = en ? '../../' : '../';
  const assets = root + 'assets/';
  const homeHref = en ? '../../en/index.html' : '../index.html';
  const languageHref = en ? '../../guide/index.html' : '../en/guide/index.html';
  const coverHref = `${assets}skills/using-skills-cover.png`;
  const siteName = en ? "Xiaobai's Skill Library" : '小白的技能库';
  const byline = en ? 'Xiaobai' : '小白';

  const pageHead = `<!doctype html>
<html lang="${en ? 'en' : 'zh-CN'}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(copy.seoTitle)} · ${escapeHtml(siteName)}</title>
    <meta name="description" content="${escapeHtml(copy.seoDescription)}">
    <link rel="icon" href="${assets}brand/favicon.svg">
    <link rel="stylesheet" href="${assets}styles/skill.css">
    <script defer src="${assets}scripts/course-language.js"></script>
    <script defer src="${assets}scripts/skills.js"></script>
  </head>`;

  const topbar = `<header class="coursebar">
      <nav aria-label="${escapeHtml(siteName)}">
        <span class="brand">
          <a class="home-icon" href="${homeHref}" aria-label="${escapeHtml(en ? 'Skill library home' : '技能库首页')}"><img width="26" height="26" src="${assets}brand/skills-mark.svg" alt=""></a>
          <span>${escapeHtml(siteName)}</span>
        </span>
        <a class="playground-nav" href="${homeHref}"${en ? ' lang="en"' : ''}>${escapeHtml(ui.allSkills)}</a>
        <span class="rule"></span>
        <a class="language" href="${languageHref}" hreflang="${en ? 'zh-CN' : 'en'}" aria-label="${escapeHtml(ui.languageSwitch)}">
          ${icons.globe}
          <span lang="${en ? 'zh-CN' : 'en'}">${escapeHtml(ui.languageText)}</span>
        </a>
        <a class="github-link" target="_blank" rel="noopener" href="${repository}" aria-label="${escapeHtml(ui.github)}" title="${escapeHtml(ui.github)}"><img src="${assets}brand/github.svg" width="18" height="18" alt=""></a>
      </nav>
    </header>`;

  const subhead = (title: string, tag: 'h3' | 'h4' = 'h3') =>
    `<${tag} class="skill-subhead${tag === 'h4' ? ' skill-subhead-sm' : ''}">${inline(title)}</${tag}>`;
  const paragraph = (text: string) => `<p>${inline(text)}</p>`;

  function renderFaq(items: { q: string; a: string }[]) {
    return `<div class="skill-faq">
${items
  .map(
    (item, index) => `  <details${index === 0 ? ' open' : ''}>
    <summary>${inline(item.q)}</summary>
    <p>${inline(item.a)}</p>
  </details>`,
  )
  .join('\n')}
</div>`;
  }

  function renderSection(section: GuideCopy['sections'][number], index: number) {
    const body = section.blocks
      .map(block => {
        switch (block.type) {
          case 'p':
            return paragraph(block.text);
          case 'subhead':
            return subhead(block.text);
          case 'code':
            return codeBlock(block.code, block.label, ui.copy, ui.copied);
          case 'list': {
            const tag = block.ordered ? 'ol' : 'ul';
            const className = block.ordered ? 'skill-steps' : 'skill-list';
            return `<${tag} class="${className}">
${block.items.map(item => `  <li>${inline(item)}</li>`).join('\n')}
</${tag}>`;
          }
          case 'table':
            return table(
              block.columns,
              block.rows.map(row => row.map(cell => inline(cell))),
            );
          case 'faq':
            return renderFaq(block.items);
        }
      })
      .join('\n');
    return `<div class="slide-heading">
  <h2 id="${escapeHtml(section.id)}"><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${inline(section.title)}</h2>
</div>
${body}`;
  }

  const tocLinks = copy.sections
    .map(
      (section, index) =>
        `          <li><a href="#${escapeHtml(section.id)}"><span>${String(index + 1).padStart(2, '0')}</span>${escapeHtml(section.title)}</a></li>`,
    )
    .join('\n');

  const sectionsMarkup = copy.sections.map((section, index) => renderSection(section, index)).join('\n');

  const relatedCards = skills
    .map(skill => `<a href="${escapeHtml(skill.href)}"><small>${escapeHtml(skill.label)}</small>${escapeHtml(skill.title)}</a>`)
    .join('\n            ');

  const body = `<body class="guide-page">
    ${topbar}
    <main>
      <article>
        <header class="lesson-head">
          <div class="cover" aria-hidden="true">
            <img src="${coverHref}" width="960" height="540" alt="">
          </div>
          <div class="identity">
            <p class="eyebrow">${escapeHtml(siteName)} · ${inline(copy.kicker)}</p>
            <h1>${inline(copy.title)}</h1>
            <div class="deck-link">
              <span class="author"><img src="${assets}brand/skills-mark.svg" width="18" height="18" alt="">${byline}</span>
              <a href="${homeHref}">${escapeHtml(ui.allSkills)}</a>
            </div>
          </div>
        </header>
        <details class="contents">
          <summary>${escapeHtml(ui.toc)} <span>${copy.sections.length}</span></summary>
          <nav aria-label="${escapeHtml(ui.toc)}">
            <ol>
${tocLinks}
            </ol>
          </nav>
        </details>
${sectionsMarkup}
        <nav class="related-lessons" aria-labelledby="related-skills">
          <h2 id="related-skills">${escapeHtml(ui.relatedTitle)}</h2>
          <div>
            ${relatedCards}
            <a href="${repository}" target="_blank" rel="noopener"><small>GitHub</small>${escapeHtml(ui.source)}</a>
          </div>
        </nav>
      </article>
    </main>
  </body>
</html>
`;

  return `${pageHead}
${body}`;
}
