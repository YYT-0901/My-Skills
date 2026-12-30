import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Locale, SkillCopy, SkillMeta } from './skill-types.ts';
import { countFiles, createZip } from './zip.ts';

export type Skill = {
  meta: SkillMeta;
  copies: Record<Locale, SkillCopy>;
  sourceDir: string;
  zipPath: string;
  stats: {
    files: number;
    bytes: number;
    zipBytes: number;
    scripts: number;
    templates: number;
  };
};

export function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  if (bytes >= 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return bytes + ' B';
}

export function assertSameShape(left: unknown, right: unknown, path: string) {
  if (Array.isArray(left) || Array.isArray(right)) {
    if (!Array.isArray(left) || !Array.isArray(right)) throw new Error('Locale shape mismatch at ' + path);
    if (left.length !== right.length) throw new Error('Locale array length mismatch at ' + path);
    left.forEach((item, index) => assertSameShape(item, right[index], `${path}[${index}]`));
    return;
  }
  if (left && right && typeof left === 'object' && typeof right === 'object') {
    const leftKeys = Object.keys(left).sort();
    const rightKeys = Object.keys(right).sort();
    if (leftKeys.join('|') !== rightKeys.join('|')) throw new Error('Locale keys mismatch at ' + path);
    for (const key of leftKeys) {
      assertSameShape((left as Record<string, unknown>)[key], (right as Record<string, unknown>)[key], path + '.' + key);
    }
    return;
  }
  if (typeof left !== typeof right) throw new Error('Locale type mismatch at ' + path);
}

export async function loadSkills(options: { writeZips?: boolean } = {}): Promise<Skill[]> {
  const root = 'skills';
  const folders = existsSync(root)
    ? readdirSync(root, { withFileTypes: true })
        .filter(entry => entry.isDirectory() && existsSync(join(root, entry.name, 'meta.ts')))
        .map(entry => entry.name)
    : [];
  const skills: Skill[] = [];
  for (const folder of folders) {
    const directory = join(process.cwd(), root, folder);
    const metaModule = await import(pathToFileURL(join(directory, 'meta.ts')).href) as { meta: SkillMeta };
    const zhModule = await import(pathToFileURL(join(directory, 'zh.ts')).href) as { zh: SkillCopy };
    const enModule = await import(pathToFileURL(join(directory, 'en.ts')).href) as { en: SkillCopy };
    const meta = metaModule.meta;
    if (meta.slug !== folder) throw new Error(`Skill folder "${folder}" does not match slug "${meta.slug}"`);
    assertSameShape(zhModule.zh, enModule.en, folder);
    const sourceDir = join('skill-sources', meta.slug);
    if (!existsSync(sourceDir)) throw new Error('Missing skill source: ' + sourceDir);
    const templateDir = join(sourceDir, 'assets', 'project');
    const zip = createZip(sourceDir, meta.slug);
    const zipPath = join('assets', 'downloads', meta.slug + '.zip');
    if (options.writeZips !== false) {
      mkdirSync(join('assets', 'downloads'), { recursive: true });
      writeFileSync(zipPath, zip.buffer);
    }
    skills.push({
      meta,
      copies: { zh: zhModule.zh, en: enModule.en },
      sourceDir,
      zipPath,
      stats: {
        files: countFiles(sourceDir),
        bytes: zip.bytes,
        zipBytes: zip.buffer.length,
        scripts: existsSync(join(sourceDir, 'scripts'))
          ? countFiles(join(sourceDir, 'scripts'), path => path.endsWith('.py'))
          : 0,
        templates: existsSync(templateDir) ? countFiles(templateDir) : 0,
      },
    });
  }
  skills.sort((a, b) => a.meta.order - b.meta.order);
  return skills;
}

export function downloadPublicPath(skill: Skill) {
  return `/assets/downloads/${skill.meta.slug}.zip`;
}
