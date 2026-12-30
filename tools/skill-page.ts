import type { Locale, SkillCopy } from './skill-types.ts';
import { codeBlock, escapeHtml, icons, inline, table } from './article.ts';
import { formatBytes, type Skill } from './skills.ts';

const repository = 'https://github.com/YYT-0901/My-Skills';

export function renderSkillPage(skill: Skill, locale: Locale) {
  const en = locale === 'en';
  const copy: SkillCopy = skill.copies[locale];
  const meta = skill.meta;
  const ui = copy.ui;
  const t = (zh: string, english: string) => (en ? english : zh);
  const root = en ? '../../../' : '../../';
  const assets = root + 'assets/';
  const homeHref = en ? '../../../en/index.html' : '../../index.html';
  const languageHref = en ? '../' : 'en/';
  const downloadHref = `${root}assets/downloads/${meta.slug}.zip`;
  const coverHref = `${assets}skills/${meta.slug}-cover.png`;
  const sourceUrl = `${repository}/tree/main/${meta.repoPath}`;
  const siteName = t('小白的技能库', "Xiaobai's Skill Library");
  const zipSize = formatBytes(skill.stats.zipBytes);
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
          <a class="home-icon" href="${homeHref}" aria-label="${escapeHtml(ui.home)}"><img width="26" height="26" src="${assets}brand/skills-mark.svg" alt=""></a>
          <span>${escapeHtml(siteName)}</span>
        </span>
        <a class="playground-nav" href="${downloadHref}" download data-skill="${escapeHtml(meta.slug)}"${en ? ' lang="en"' : ''}>${escapeHtml(ui.download)}</a>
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
  const note = (text: string) => `<p class="skill-note">${inline(text)}</p>`;

  type Section = { id: string; title: string; html: string };
  const sections: Section[] = [];
  const addSection = (id: string, title: string, body: string) => {
    const number = String(sections.length + 1).padStart(2, '0');
    sections.push({
      id,
      title,
      html: `<div class="slide-heading">
  <h2 id="${id}"><span aria-hidden="true">${number}</span>${inline(title)}</h2>
</div>
${body}`,
    });
  };

  // 01 · Capabilities
  const capabilityBlocks = copy.capabilities.items
    .map(
      item => `<p class="skill-tag">${inline(item.tag)}</p>
${subhead(item.title)}
${paragraph(item.body)}`,
    )
    .join('\n');
  const fitBlocks = copy.capabilities.fit
    .map(
      group => `${subhead(group.label)}
<ul class="skill-list">
${group.items.map(item => `  <li>${inline(item)}</li>`).join('\n')}
</ul>`,
    )
    .join('\n');
  addSection(
    'capabilities',
    copy.capabilities.title,
    `${paragraph(copy.capabilities.lead)}
${capabilityBlocks}
${fitBlocks}`,
  );

  // 02 · Quick start
  const startSteps = `<ol class="skill-steps">
${copy.quickstart.steps
  .map(
    step => `  <li>
    ${subhead(step.title)}
    ${paragraph(step.body)}
    ${step.code ? codeBlock(step.code, step.codeLabel ?? 'shell', ui.copy, ui.copied) : ''}
  </li>`,
  )
  .join('\n')}
</ol>`;
  addSection(
    'quickstart',
    copy.quickstart.title,
    `${paragraph(copy.quickstart.lead)}
${startSteps}
${subhead(copy.quickstart.prompt.title)}
${paragraph(copy.quickstart.prompt.body)}
${codeBlock(copy.quickstart.prompt.code, copy.quickstart.prompt.codeLabel, ui.copy, ui.copied)}`,
  );

  // 03 · Usage & optional command builder
  const builder = copy.usage.builder;
  const fields = builder?.fields;
  const builderMarkup = builder && fields ? `<div class="skill-builder" data-builder>
  <h3 class="builder-title">${inline(builder.title)}</h3>
  <div class="builder-grid">
    <label class="builder-field builder-field-wide"><span>${inline(fields.target.label)}</span><input id="b-target" type="text" value="${escapeHtml(fields.target.value)}" spellcheck="false" autocomplete="off"><small>${inline(fields.target.hint)}</small></label>
    <label class="builder-field"><span>${inline(fields.name.label)}</span><input id="b-name" type="text" value="${escapeHtml(fields.name.value)}" spellcheck="false" autocomplete="off"><small>${inline(fields.name.hint)}</small></label>
    <label class="builder-field"><span>${inline(fields.group.label)}</span><input id="b-group" type="text" value="${escapeHtml(fields.group.value)}" spellcheck="false" autocomplete="off"><small>${inline(fields.group.hint)}</small></label>
    <label class="builder-field"><span>${inline(fields.package.label)}</span><input id="b-package" type="text" value="" placeholder="${escapeHtml(fields.package.placeholder)}" data-placeholder="${escapeHtml(fields.package.placeholder)}" spellcheck="false" autocomplete="off"><small>${inline(fields.package.hint)}</small></label>
    <label class="builder-field"><span>${inline(fields.java.label)}</span><select id="b-java"><option value="17" selected>17</option><option value="21">21</option></select><small>${inline(fields.java.hint)}</small></label>
    <label class="builder-field builder-field-wide"><span>${inline(fields.modules.label)}</span><input id="b-modules" type="text" value="${escapeHtml(fields.modules.value)}" spellcheck="false" autocomplete="off"><small>${inline(fields.modules.hint)}</small></label>
    <label class="builder-check"><input id="b-dry" type="checkbox"><span class="builder-check-copy"><strong>${inline(fields.dryRun.label)}</strong><small>${inline(fields.dryRun.hint)}</small></span></label>
  </div>
  <div class="builder-output">
    <div class="builder-output-head">
      <span>${escapeHtml(builder.outputLabel)}</span>
      <button class="copy-btn" type="button" data-copy-output="b-output" data-copied-label="${escapeHtml(ui.copied)}">${icons.copy}<span class="copy-text">${escapeHtml(ui.copy)}</span></button>
    </div>
    <pre><code id="b-output"></code></pre>
  </div>
  <p class="builder-note">${inline(builder.note)}</p>
</div>` : '';
  addSection(
    'usage',
    copy.usage.title,
    `${paragraph(copy.usage.lead)}
${builderMarkup}
${subhead(copy.usage.paramsTitle)}
${table(
  [copy.usage.columns.flag, copy.usage.columns.value, copy.usage.columns.required, copy.usage.columns.desc],
  copy.usage.params.map(row => [
    `<code>${escapeHtml(row.flag)}</code>`,
    inline(row.value),
    escapeHtml(row.required),
    inline(row.desc),
  ]),
)}
${note(copy.usage.note)}`,
  );

  // 04 · Generated structure
  const moduleBlocks = copy.structure.modules
    .map(
      item => `<h4 class="skill-subhead skill-subhead-sm"><code>${escapeHtml(item.pkg)}</code> · ${inline(item.role)}</h4>
${paragraph(item.body)}`,
    )
    .join('\n');
  addSection(
    'structure',
    copy.structure.title,
    `${paragraph(copy.structure.lead)}
${subhead(copy.structure.treeTitle)}
${codeBlock(copy.structure.tree, t('目录结构', 'tree'), ui.copy, ui.copied)}
${note(copy.structure.treeNote)}
${subhead(copy.structure.boundaryTitle)}
${moduleBlocks}
${subhead(copy.structure.rulesTitle)}
<ul class="skill-list">
${copy.structure.rules.map(rule => `  <li>${inline(rule)}</li>`).join('\n')}
</ul>`,
  );

  // 05 · Workflow
  const workflowSteps = `<ol class="skill-steps">
${copy.workflow.steps
  .map(
    step => `  <li>
    ${subhead(step.title)}
    ${paragraph(step.body)}
  </li>`,
  )
  .join('\n')}
</ol>`;
  addSection(
    'workflow',
    copy.workflow.title,
    `${paragraph(copy.workflow.lead)}
${workflowSteps}
${subhead(copy.workflow.resumeTitle)}
${paragraph(copy.workflow.resumeBody)}
<ul class="skill-list">
${copy.workflow.resumePoints.map(point => `  <li>${inline(point)}</li>`).join('\n')}
</ul>`,
  );

  // 06 · Stack
  const stackGroups = copy.stack.groups
    .map(
      group => `<h4 class="skill-subhead skill-subhead-sm">${inline(group.name)} <span class="skill-subhead-note">${inline(group.note)}</span></h4>
<ul class="skill-chips">
${group.items
  .map(item => `  <li><code>${escapeHtml(item.name)}</code>${item.version ? `<span>${escapeHtml(item.version)}</span>` : ''}</li>`)
  .join('\n')}
</ul>`,
    )
    .join('\n');
  addSection(
    'stack',
    copy.stack.title,
    `${paragraph(copy.stack.lead)}
${stackGroups}
${subhead(copy.stack.profilesTitle)}
${table(
  [copy.stack.profileColumns.profile, copy.stack.profileColumns.label, copy.stack.profileColumns.desc],
  copy.stack.profiles.map(row => [`<code>${escapeHtml(row.profile)}</code>`, `<strong>${inline(row.label)}</strong>`, inline(row.desc)]),
)}
${subhead(copy.stack.envTitle)}
${table(
  [copy.stack.envColumns.name, copy.stack.envColumns.service],
  copy.stack.env.map(row => [`<code>${escapeHtml(row.name)}</code>`, inline(row.service)]),
)}
${note(copy.stack.envNote)}`,
  );

  // 07 · Verify
  const verifyChecks = `<ul class="skill-list skill-checks">
${copy.verify.checks
  .map(check => `  <li><strong>${inline(check.title)}</strong> ${inline(check.body)}</li>`)
  .join('\n')}
</ul>`;
  addSection(
    'verify',
    copy.verify.title,
    `${paragraph(copy.verify.lead)}
${copy.verify.commands.map(command => codeBlock(command.code, command.label, ui.copy, ui.copied)).join('\n')}
${verifyChecks}
${subhead(copy.verify.resultTitle)}
${codeBlock(copy.verify.resultCode, 'json', ui.copy, ui.copied)}
${note(copy.verify.resultNote)}`,
  );

  // 08 · FAQ
  const faqItems = `<div class="skill-faq">
${copy.faq.items
  .map(
    (item, index) => `  <details${index === 0 ? ' open' : ''}>
    <summary>${inline(item.q)}</summary>
    <p>${inline(item.a)}</p>
  </details>`,
  )
  .join('\n')}
</div>`;
  addSection('faq', copy.faq.title, `${paragraph(copy.faq.lead)}\n${faqItems}`);

  // 09 · Download
  const downloadButton = (small = false) => `<a class="skill-download${small ? ' skill-download-small' : ''}" href="${downloadHref}" download data-skill="${escapeHtml(meta.slug)}">
  ${icons.download}
  <span><strong>${escapeHtml(small ? ui.download : copy.hero.primaryCta)}</strong><small>ZIP · ${zipSize} · v${escapeHtml(meta.version)}</small></span>
</a>`;
  const guideHref = en ? '../../../en/guide/' : '../../guide/';
  const guideNote = en
    ? `New to skills? [How to use an Agent Skill](${guideHref}) walks through installation, invocation and updates.`
    : `第一次使用技能？[《如何使用 Agent Skill》](${guideHref}) 里有完整的安装、调用与更新说明。`;
  addSection(
    'download',
    copy.download.title,
    `${paragraph(copy.download.lead)}
<div class="skill-download-row">
${downloadButton()}
</div>
${note(copy.download.zipNote)}
${subhead(copy.download.contentsTitle)}
<ul class="skill-package">
${copy.download.contents.map(item => `  <li><code>${escapeHtml(item.path)}</code><span>${inline(item.role)}</span></li>`).join('\n')}
</ul>
${note(guideNote)}
${subhead(copy.download.closingTitle)}
${paragraph(copy.download.closingBody)}
<div class="skill-download-row">
${downloadButton(true)}
</div>`,
  );

  const tocLinks = sections
    .map(
      (item, index) =>
        `          <li><a href="#${item.id}"><span>${String(index + 1).padStart(2, '0')}</span>${escapeHtml(item.title)}</a></li>`,
    )
    .join('\n');

  const body = `<body class="skill-page" data-skill="${escapeHtml(meta.slug)}">
    ${topbar}
    <main>
      <article>
        <header class="lesson-head">
          <div class="cover" aria-hidden="true">
            <img src="${coverHref}" width="960" height="540" alt="">
          </div>
          <div class="identity">
            <p class="eyebrow">${escapeHtml(siteName)} · ${inline(copy.hero.kicker)}</p>
            <h1>${inline(copy.title)}</h1>
            <div class="deck-link">
              <span class="author"><img src="${assets}brand/skills-mark.svg" width="18" height="18" alt="">${byline}</span>
              <a href="${downloadHref}" download data-skill="${escapeHtml(meta.slug)}">${escapeHtml(copy.hero.primaryCta)} · ZIP ${zipSize}</a>
            </div>
          </div>
        </header>
        <details class="contents">
          <summary>${escapeHtml(ui.toc)} <span>${sections.length}</span></summary>
          <nav aria-label="${escapeHtml(ui.toc)}">
            <ol>
${tocLinks}
            </ol>
          </nav>
        </details>
${sections.map(item => item.html).join('\n')}
        <nav class="related-lessons" aria-labelledby="related-skills">
          <h2 id="related-skills">${en ? 'Keep exploring' : '继续了解'}</h2>
          <div>
            <a href="${homeHref}"><small>${escapeHtml(ui.home)}</small>${escapeHtml(ui.navSkills)}</a>
            <a href="${sourceUrl}" target="_blank" rel="noopener"><small>${escapeHtml(ui.source)}</small>${escapeHtml(meta.name)}</a>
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
