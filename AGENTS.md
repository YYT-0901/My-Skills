# Skill library

This repository is a bilingual site for downloadable Agent Skills. The site contains the homepage, a shared usage guide, skill articles, generated styles and scripts, and ZIP downloads.

## Skill packages and articles

- Put the complete, self-contained skill package in `skill-sources/<slug>/`. The ZIP is built from this folder and must not require files outside it.
- Author metadata in `skills/<slug>/meta.ts` and both languages in `skills/<slug>/zh.ts` and `skills/<slug>/en.ts`. Use the types in `tools/skill-types.ts`; keep both languages structurally identical.
- Keep articles practical and concrete: what the skill does and does not fit, commands, parameters, generated structure, workflow, stack, verification, FAQ and download contents. Match commands, paths, flags, versions and values to the actual skill package. Do not repeat installation or invocation instructions in each skill article; point to the shared usage guide at `guide/` (Chinese) or `en/guide/` (English) instead.
- Use Markdown backticks for literal commands, paths, identifiers and short expressions; the renderer converts them to `<code>`. Use **strong emphasis** sparingly for key ideas. Do not add raw HTML to copy strings except the homepage hero title.
- Keep Chinese and English in the same order with matching section anchors: `capabilities`, `quickstart`, `usage`, `structure`, `workflow`, `stack`, `verify`, `faq`, `download`.
- Use Xiaobai for the English byline and 小白 for Chinese. Release dates use `YYYY-MM`; bump the version when the skill package changes.

## Page and interactions

- Keep the original site layout and typography: the homepage uses `src/styles/home.css` (paper hero, 3D book stage, shelf and feature row) with `coursebar.css` and `theme.css`; skill articles reuse the original lesson card, cover header, contents accordion and 700px prose column from `src/styles/lesson.css`, with skill-only additions in `src/styles/skill.css`. Keep responsive layouts and reduced-motion behavior.
- The language switch preserves the current section via the URL hash. `src/skills.ts` also powers copy buttons, the live command builder (`#b-target`, `#b-name`, `#b-group`, `#b-package`, `#b-java`, `#b-modules`, `#b-dry`, `#b-output`) and the contents scroll spy.
- The shared usage guide is authored in `src/guide/zh.ts` and `src/guide/en.ts`, rendered by `tools/build-guide.ts` to `guide/index.html` and `en/guide/index.html`, and linked from the homepage feature card and each skill article. Keep both languages structurally identical with matching section anchors.
- Skill page source is generated under `skills/<slug>/index.html` and `skills/<slug>/en/index.html`; these files are ignored. In `site-dist`, English skill pages move to `/en/skills/<slug>/` and their links are rewritten. All downloads use `a[download][data-skill]`. The homepage top bar has no ZIP download link; downloads live on skill articles.
- Update homepage copy in `src/home/zh.json` and `src/home/en.json`, and markup in `src/home/template.html`. Homepage skill cards come from `skills/*/meta.ts`; `src/home/zh.json` and `en.json` must keep the same keys.

## Build and check

- `npm run skills` builds deterministic ZIPs into `assets/downloads/` and renders both languages for every `skills/<slug>/` folder. Pass slugs to rebuild only those: `npm run skills -- springboot-monolith`.
- `npm run pages` bundles browser scripts into `assets/scripts/`, fonts and CSS into `assets/styles/`, and generates `index.html`, `en/index.html`, `guide/index.html` and `en/guide/index.html`. Run it after changing any `src/` script, style, homepage copy or guide copy.
- `npm run build` runs `skills`, then `pages`, then `tools/build-site.ts`, which writes only the public files to `site-dist/` and regenerates SEO metadata, `sitemap.xml` and `robots.txt`.
- `npm run typecheck` must pass. New `.ts` files use explicit `.ts` extensions on imports and `import type` for type-only imports.
- Preview with a local static server, e.g. `python -m http.server 8000`, from the repository root. Check `/`, `/en/`, `/guide/`, `/en/guide/`, `/skills/<slug>/` and `/skills/<slug>/en/` locally (the `site-dist` build uses `/en/guide/` and `/en/skills/<slug>/`). Exercise copy buttons, the command builder, the language switch hash, download links and the ZIP contents.
- To add a skill, add `skill-sources/<slug>/` and `skills/<slug>/{meta,zh,en}.ts`, add its README row, then run `npm run build`. No build files need editing for additional skills.
- Keep temporary recordings, raw audio, frames and preview downloads out of the repository. `assets/downloads/`, generated pages and `site-dist/` are git-ignored.
