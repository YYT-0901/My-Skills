import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import Mustache from 'mustache';
import english from '../src/home/en.json' with { type: 'json' };
import chinese from '../src/home/zh.json' with { type: 'json' };
import { loadSkills } from './skills.ts';

type HomeCopy = typeof chinese;

export async function buildHome() {
  const template = readFileSync('src/home/template.html', 'utf8');
  const library = await loadSkills();
  const featured = library[0];
  if (!featured) throw new Error('No skills found to feature on the homepage');
  mkdirSync('en', { recursive: true });

  for (const en of [false, true]) {
    const copy: HomeCopy = en ? english : chinese;
    const locale = en ? 'en' : 'zh';
    const root = en ? '../' : '';
    const index = en ? 'en/index.html' : 'index.html';
    const skills = library.map(skill => {
      const meta = skill.meta;
      const order = String(meta.order).padStart(2, '0');
      return {
        id: order,
        label: `${copy.skillLabel} ${order}`,
        title: meta.displayName[locale],
        cover: `assets/skills/${meta.slug}-book.png`,
        alt: `${meta.displayName[locale]} ${copy.coverAlt}`,
        summary: meta.summary[locale],
        href: `${root}skills/${meta.slug}/${en ? 'en/' : ''}`,
      };
    });
    const html = Mustache.render(template, {
      ...copy,
      skills,
      root,
      en,
      lang: en ? 'en' : 'zh-CN',
      otherLang: en ? 'zh-CN' : 'en',
      switchPath: en ? '../index.html' : 'en/index.html',
      startPath: skills[0].href,
      heroPoster: `assets/skills/${featured.meta.slug}-poster.png`,
      featureHref: 'guide/index.html',
      featureCover: 'assets/skills/using-skills-cover.png',
    });
    writeFileSync(index, html);
    console.log(`Built homepage (${locale})`);
  }
}
