import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderSkillPage } from './skill-page.ts';
import { formatBytes, loadSkills } from './skills.ts';

const skills = await loadSkills();
const selected = new Set(process.argv.slice(2));
const ids = skills.map(skill => skill.meta.slug);
for (const id of selected) {
  if (!ids.includes(id)) throw new Error(`Unknown skill "${id}". Available: ${ids.join(', ')}`);
}

for (const skill of skills) {
  if (selected.size && !selected.has(skill.meta.slug)) continue;
  const base = join('skills', skill.meta.slug);
  mkdirSync(join(base, 'en'), { recursive: true });
  writeFileSync(join(base, 'index.html'), renderSkillPage(skill, 'zh'));
  writeFileSync(join(base, 'en', 'index.html'), renderSkillPage(skill, 'en'));
  console.log(
    `Built ${skill.meta.slug} (zh + en) · ${skill.stats.files} files · zip ${formatBytes(skill.stats.zipBytes)}`,
  );
}
