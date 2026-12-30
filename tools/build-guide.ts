import { mkdirSync, writeFileSync } from 'node:fs';
import { en } from '../src/guide/en.ts';
import { zh } from '../src/guide/zh.ts';
import { renderGuidePage } from './guide-page.ts';
import { assertSameShape, loadSkills } from './skills.ts';

export async function buildGuide() {
  assertSameShape(zh, en, 'guide');
  const skills = (await loadSkills({ writeZips: false })).map(skill => ({
    slug: skill.meta.slug,
    title: skill.meta.displayName,
    order: skill.meta.order,
  }));

  for (const locale of ['zh', 'en'] as const) {
    const isEn = locale === 'en';
    const copy = isEn ? en : zh;
    const directory = isEn ? 'en/guide' : 'guide';
    const html = renderGuidePage(
      copy,
      locale,
      skills.map(skill => ({
        label: `${copy.ui.skillLabel} ${String(skill.order).padStart(2, '0')}`,
        title: skill.title[locale],
        href: isEn ? `../../skills/${skill.slug}/en/` : `../skills/${skill.slug}/`,
      })),
    );
    mkdirSync(directory, { recursive: true });
    writeFileSync(`${directory}/index.html`, html);
    console.log(`Built guide (${locale})`);
  }
}
