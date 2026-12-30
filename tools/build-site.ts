// Publish the skills site: homepages, skill articles, generated assets and ZIP downloads.
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { addSeo, loadSeoPages, origin, sitemap } from './seo.ts';

const paths = new Set<string>();
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const output = 'site-dist';
const pages = await loadSeoPages();

function iconLink(file: string) {
  const version = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12);
  return `<link rel="icon" type="image/svg+xml" href="/${file}?v=${version}">`;
}
const siteIcon = iconLink('assets/brand/favicon.svg');

/** Map source paths to the public URL structure. */
function publicPath(path: string) {
  return path.replace(/^\/skills\/([^/]+)\/en(?:\/(?:index\.html)?)?$/, '/en/skills/$1/');
}

function publishHtml(file: string) {
  const base = new URL(file, origin);
  const html = readFileSync(file, 'utf8');
  // Resolve links against the source location before moving the document.
  const rewritten = html.replace(/\b(href|src|srcset|poster)="([^"]+)"/g, (attribute, name: string, value: string) => {
    if (/^(?:#|\?|\/\/|[a-z]+:)/i.test(value)) return attribute;
    const url = new URL(value, base);
    const path = publicPath(url.pathname).replace(/\/index\.html$/, '/');
    return name + '="' + path + url.search + url.hash + '"';
  });
  const path = publicPath(base.pathname).replace(/\/index\.html$/, '/');
  paths.add(path);
  const withIcon = rewritten.includes('<link rel="icon"')
    ? rewritten.replace(/<link rel="icon"[^>]*>/, siteIcon)
    : rewritten.replace('<head>', '<head>\n  ' + siteIcon);
  // Run after the language redirect check. Downloads bypass publishHtml.
  const analytics = '<script defer src="/assets/scripts/site-analytics.js"></script>';
  return addSeo(withIcon, path, pages).replace(/<\/head>/i, analytics + '\n</head>');
}

function publish(file: string) {
  const publicFile = publicPath('/' + file);
  const destination = output + (publicFile.endsWith('/') ? publicFile + 'index.html' : publicFile);
  mkdirSync(dirname(destination), { recursive: true });
  if (file.endsWith('.html')) writeFileSync(destination, publishHtml(file));
  else copyFileSync(file, destination);
}

function publishDirectory(directory: string) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = directory + '/' + entry.name;
    if (entry.name.startsWith('.')) continue;
    if (entry.isDirectory()) publishDirectory(path);
    else if (entry.isFile() && /\.(html|css|js|svg|png|jpe?g|webp|gif|ico|woff2?|txt|pdf|zip)$/i.test(path)) publish(path);
  }
}

rmSync(output, { recursive: true, force: true });
publish('index.html');
publish('en/index.html');
publish('guide/index.html');
publish('en/guide/index.html');
for (const file of [
  'assets/brand/favicon.svg',
  'assets/brand/skills-mark.svg',
  'assets/brand/github.svg',
  'assets/brand/pixel-frame.svg',
  'assets/books/paper.svg',
  'assets/books/orbit.svg',
  'assets/books/solids.svg',
]) publish(file);
copyFileSync('assets/brand/favicon.ico', output + '/favicon.ico');
for (const directory of ['assets/downloads', 'assets/scripts', 'assets/skills', 'assets/styles', 'skills']) publishDirectory(directory);

writeFileSync(output + '/sitemap.xml', sitemap(paths, pages));
writeFileSync(output + '/robots.txt', `User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`);
writeFileSync(
  output + '/_redirects',
  [...paths]
    .sort()
    .map(path => `${path}index.html ${path} 301`)
    .join('\n') + '\n',
);
