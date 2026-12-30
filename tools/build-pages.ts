import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { extname } from 'node:path';
import { build } from 'esbuild';
import { buildGuide } from './build-guide.ts';
import { buildHome } from './build-home.ts';

const scripts = 'assets/scripts';
const styles = 'assets/styles';

// Generated assets are rebuilt from src so stale files never leak into site-dist.
rmSync(scripts, { recursive: true, force: true });
rmSync(styles, { recursive: true, force: true });
mkdirSync(scripts, { recursive: true });
mkdirSync(styles, { recursive: true });

// Classic scripts keep local file previews working. The hero lazy-loads Three.js.
await build({
  entryPoints: {
    'course-language': 'src/language.ts',
    'site-analytics': 'src/analytics.ts',
    skills: 'src/skills.ts',
    'home-hero': 'src/home/hero.ts',
  },
  outdir: scripts,
  bundle: true,
  format: 'iife',
  banner: { js: '// Generated from src by npm run pages.' },
});

const mime: Record<string, string> = {
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};
// Only the local preview needs inline artwork. Hidden files stay out of site-dist.
const localArt = Object.fromEntries(
  readdirSync('assets/skills')
    .filter(name => extname(name).toLowerCase() in mime)
    .map(name => [
      name,
      `data:${mime[extname(name).toLowerCase()]};base64,` + readFileSync('assets/skills/' + name, 'base64'),
    ]),
);
for (const local of [false, true]) {
  await build({
    entryPoints: ['src/home/book.ts'],
    outfile: scripts + (local ? '/.book-3d.local.js' : '/book-3d.min.js'),
    globalName: 'CourseBook',
    bundle: true,
    format: 'iife',
    minify: true,
    define: { localArt: local ? JSON.stringify(localArt) : 'null' },
  });
}

copyFileSync('node_modules/three/LICENSE', scripts + '/three-LICENSE.txt');

// Bundle the pixel display face; Chinese text falls back to system fonts.
await build({
  entryPoints: ['src/fonts.css'],
  outdir: styles,
  assetNames: 'fonts/[name]-[hash]',
  bundle: true,
  minify: true,
  loader: { '.woff2': 'file' },
});
copyFileSync('node_modules/@fontsource-variable/pixelify-sans/LICENSE', `${styles}/fonts/pixelify-sans-LICENSE.txt`);

// Preserve shared @imports and resolve font and artwork URLs from assets/styles/.
await build({
  entryPoints: [
    'src/styles/home.css',
    'src/styles/skill.css',
    'src/styles/lesson.css',
    'src/styles/coursebar.css',
    'src/styles/theme.css',
  ],
  outdir: styles,
  bundle: false,
  minify: true,
});

await buildHome();
await buildGuide();
