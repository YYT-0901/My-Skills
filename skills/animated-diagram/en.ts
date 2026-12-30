import type { SkillCopy } from '../../../tools/skill-types.ts';

export const en: SkillCopy = {
  title: 'Interactive Animated Diagrams',
  tagline: 'Turn a real system into an interactive SVG architecture diagram with perspective filters, click-to-inspect details and animated data flows — then export crisp SVG and 2x PNG images in one click.',
  seoTitle: 'animated-diagram · Interactive Animated Architecture & Flowchart Skill',
  seoDescription:
    'animated-diagram is a downloadable Agent Skill that reads real config and source, then builds interactive animated SVG architecture and flow diagrams for Antigravity with perspective filters, node details and SVG / PNG export.',
  hero: {
    kicker: 'Diagramming · Agent Skill',
    primaryCta: 'Download skill',
    secondaryCta: 'See how to use it',
    statLabels: { files: 'Skill files', scripts: 'Export script', stages: 'Design steps', java: 'Export formats' },
    packageTitle: 'Inside the package',
    packageCaption: 'One ZIP with the guide, layout rules and a reusable HTML/SVG template.',
  },
  ui: {
    back: 'All skills',
    home: 'Skill library',
    download: 'Download skill',
    read: 'Read the guide',
    copy: 'Copy',
    copied: 'Copied',
    version: 'Version',
    updated: 'Updated',
    files: 'Files',
    size: 'Size',
    byline: 'Author',
    source: 'View source',
    toc: 'Contents',
    onThisPage: 'On this page',
    navSkills: 'All skills',
    navGuide: 'How to use',
    languageSwitch: '切换到中文',
    languageText: '中文',
    github: 'View site source on GitHub',
    footerNote: 'Reusable AI workflows, packaged as skills you can download.',
    footerCredit: 'Curated and maintained by Xiaobai',
  },
  capabilities: {
    title: 'What it does',
    lead: '`animated-diagram` turns “draw a diagram that actually explains the system” into a reusable AI workflow: ground it in facts first, then build an SVG with perspective switching, animated data flows and click-to-inspect details.',
    items: [
      {
        tag: 'Evidence',
        title: 'Read code and config before drawing',
        body: 'When diagramming a codebase or deployment, the skill checks real files such as `compose.yaml`, routes, proxy functions and `.env.example` before extracting zones, nodes and flows. It does not invent components, ports or protocols.',
      },
      {
        tag: 'Interaction',
        title: 'Animated flows and perspective filters',
        body: 'The template ships with `.animated-dash` flow lines, `data-tags` perspective tabs and `.dimmed` state. Users switch between views such as “All / Main flow / Async & external” to focus on one path without secondary lines getting in the way.',
      },
      {
        tag: 'Details',
        title: 'Click a node to inspect the implementation notes',
        body: 'Every `.arch-node` can carry ports, paths, config evidence or dependency notes through `data-info`. Clicking it updates the detail strip at the bottom, turning the diagram into an explorable document.',
      },
      {
        tag: 'Export',
        title: 'One-click SVG and 2x PNG export',
        body: 'The template keeps the Export SVG and Export PNG buttons. Before export, `var(--*)` theme tokens are resolved to concrete computed colors: SVG stays vector, PNG renders at 2x on a solid background for READMEs, docs and slides.',
      },
      {
        tag: 'Theme',
        title: 'Semantic theme tokens only',
        body: 'Colors come from Antigravity theme tokens such as `var(--card)`, `var(--background)`, `var(--foreground)`, `var(--success)`, `var(--warning)` and `var(--chart-1..6)`, keeping contrast readable in both light and dark themes.',
      },
      {
        tag: 'Delivery',
        title: 'Pick the right artifact size',
        body: 'Compact diagrams (about 430px total height or less) ship as an embeddable `generative_ui` HTML artifact. Larger diagrams or those with more than 12 nodes ship as a standalone side-pane artifact so they never clip or crowd the chat.',
      },
    ],
    fit: [
      {
        label: 'A good fit',
        use: true,
        items: [
          'System architecture, cloud deployment topology, proxy chains, request lifecycles, CI/CD pipelines and data-flow diagrams.',
          'Architecture explanations that should live inside an Antigravity conversation, support click-to-explore details and export to static images.',
          'Diagrams that follow the host’s light/dark theme while shipping both SVG and high-resolution PNG.',
        ],
      },
      {
        label: 'Not a fit',
        use: false,
        items: [
          'Live monitoring dashboards that update from real-time metrics; this skill produces a static-structure diagram artifact.',
          'Huge auto-laid-out graphs with dozens or hundreds of nodes, or complex sequence diagrams; it is best for 2–3 zones and 6–10 core nodes.',
          'Environments that cannot run Antigravity `generative_ui` or load the allowlisted Tailwind script; the theme tokens and template interactions will not work there.',
        ],
      },
    ],
  },
  quickstart: {
    title: 'Quick start',
    lead: 'Install the skill with [How to use an Agent Skill](../../../en/guide/), then describe the system in the conversation. The examples below assume an Antigravity or coding-assistant environment that supports `generative_ui`.',
    steps: [
      {
        title: 'Describe the system and perspectives',
        body: 'State the diagram subject, source files and perspectives you want, or call the skill as `$animated-diagram`. It reads the relevant config and source first, then delivers a compact embed or standalone side-pane artifact.',
        code: 'Use $animated-diagram to read compose.yaml, routes and .env.example in this repo,\nthen draw a system architecture diagram with edge gateway, core service,\ndatabase and external callbacks, with All / Main flow / Async & external\nperspectives and SVG / PNG export buttons.',
        codeLabel: 'Prompt example',
      },
      {
        title: 'Explore it and export images',
        body: 'Switch the top perspective tabs to compare the main and async paths, and click nodes to read the detail strip. Once text fits and arrows point the right way, click Export SVG or Export PNG to save a static image.',
      },
    ],
    prompt: {
      title: 'Want to see the template first?',
      body: '`resources/template.html` in the package is a complete, directly openable example with perspective tabs, node details, animated flows and export scripts.',
      code: '<agent-embed src="file:///<artifact_path>/<diagram-name>.html"></agent-embed>',
      codeLabel: 'html · compact embed',
    },
  },
  usage: {
    title: 'Interactions and template conventions',
    lead: 'The skill builds the diagram from `resources/template.html`, replacing nodes and flows for your system. There is no command-line interface; a few data attributes and hooks are enough to check whether the output follows the contract.',
    paramsTitle: 'Key template conventions',
    columns: { flag: 'Element / attribute', value: 'Value', required: 'Required', desc: 'Purpose' },
    params: [
      { flag: 'viewBox', value: 'Canvas size', required: 'Yes', desc: 'Defaults to `0 0 880 320`. Keep compact diagrams within about 430px total height; move larger ones to a standalone side-pane artifact.' },
      { flag: 'data-tags', value: 'Space-separated modes', required: 'Yes', desc: 'For example `all main async`. Switching modes adds `.dimmed` to nodes and flows that do not carry the selected tag.' },
      { flag: 'data-info', value: 'Node note', required: 'No', desc: 'Shown in the bottom detail strip when `.arch-node` is clicked. Use it for ports, paths, config evidence or responsibility boundaries.' },
      { flag: '.animated-dash', value: 'CSS class', required: 'No', desc: 'Animates a dashed flow for primary or async paths. Exported SVG and PNG keep the dashes in a static form.' },
      { flag: 'marker-end', value: 'SVG marker', required: 'Yes', desc: 'Arrows must point in the real direction of traffic or control flow and match the legend’s color and solid/dashed meaning.' },
      { flag: 'var(--...)', value: 'Semantic theme token', required: 'Yes', desc: 'Use `--card`, `--background`, `--primary`, `--success`, `--warning`, `--chart-1..6` and friends. Never hardcode dark/light hex colors.' },
      { flag: '#export-svg', value: 'Button id', required: 'Yes', desc: 'Built into the template (alongside `#export-png`). SVG export resolves CSS variables to real colors; PNG exports at 2x on a solid theme background.' },
      { flag: '<svg> wrapper', value: '`overflow-x-auto`', required: 'Yes', desc: 'Keep a readable minimum SVG width (the template uses `min-w-[740px]`) so narrow viewports scroll horizontally instead of shrinking text.' },
    ],
    note: 'The skill only produces a diagram artifact: it does not modify business code or connect to live monitoring data. Components, ports, protocols and paths in the diagram must come from real config or source.',
  },
  structure: {
    title: 'Package and diagram structure',
    lead: 'The skill package has just three files: a main guide, a layout and visual reference, and a starter template with interactions and export built in.',
    treeTitle: 'Skill package layout',
    tree: `animated-diagram/
├── SKILL.md                    # triggers, five-step workflow and delivery checklist
├── references/
│   └── design-patterns.md      # layout coordinates, color semantics, type and anti-overlap rules
└── resources/
    └── template.html           # reusable HTML/SVG template + export scripts`,
    treeNote: 'The output is a standalone HTML artifact: the SVG sits in the middle, perspective tabs and legend above it, and a node detail strip below. Compact diagrams are embedded with `<agent-embed>`; large diagrams open as a side-pane artifact.',
    boundaryTitle: 'Responsibilities inside the template',
    modules: [
      { pkg: 'SKILL.md', role: 'Main guide', body: 'Defines when to trigger, how to extract facts from code and config, when to choose a compact versus standalone artifact, and the pre-delivery checklist.' },
      { pkg: 'references/design-patterns.md', role: 'Layout and visual spec', body: 'Documents the three-column architecture/deployment layout, flowchart and state-machine shapes, semantic colors, minimum type size and text-width budgets that prevent overlap.' },
      { pkg: 'resources/template.html', role: 'Interaction template', body: 'Provides the single-row toolbar, `data-tags` mode switching, `.animated-dash` animation, click-to-inspect detail strip and export scripts that bake CSS variables into concrete colors for SVG / 2x PNG.' },
      { pkg: '<diagram>.html', role: 'Generated diagram artifact', body: 'Contains `#diagram-svg`, the perspective button group, the bottom `#detail-bar` and export buttons. Keeps the allowlisted Tailwind script and no other external CDN.' },
    ],
    rulesTitle: 'Hard rules before delivery',
    rules: [
      '**Semantic theme tokens only**: all colors come from Antigravity tokens such as `var(--card)`, `var(--background)`, `var(--foreground)`, `var(--success)`, `var(--warning)` and `var(--chart-1..6)`. Never hardcode hex values or declare `:root` fallback colors.',
      '**Text is at least 12px**: no HTML or SVG text may be smaller. Estimate node width as CJK characters × 13 + ASCII characters × 7.5 + 24, and height as lines × 20 + 24.',
      '**Lines never collide with labels**: arrows route around node rectangles and never cut through text. Put a pill background behind any label that crosses a line.',
      '**Keep interactions light**: the toolbar is one row with perspective tabs, legend and export buttons; wrap `<svg>` in `overflow-x-auto` with a sensible minimum width.',
      '**Facts first**: never invent components, ports or protocols. If secondary curves crowd the “All” view, reveal them only in their dedicated perspective.',
    ],
  },
  workflow: {
    title: 'The five-step workflow',
    lead: 'The skill does not blindly fill a template. It understands the system first, then decides the diagram boundaries, layout and interactive perspectives.',
    steps: [
      { title: 'Extract facts from real files', body: 'When diagramming a codebase or deployment, inspect `compose.yaml`, routes, proxy functions, `.env.example` and relevant source to confirm components, ports, paths and protocols.' },
      { title: 'Distill zones, nodes and flows', body: 'Reduce the system to 2–3 boundary zones and 6–10 core nodes, each with 2–4 short lines. Differentiate primary, async/warning and auxiliary paths with line styles, and prepare 3–4 perspective tabs.' },
      { title: 'Choose layout and delivery form', body: 'Follow `references/design-patterns.md`: three columns for architecture/deployment diagrams, horizontal steps or two swimlanes for flowcharts. Compact diagrams under about 430px total height embed with `<agent-embed>`; larger ones become standalone side-pane artifacts.' },
      { title: 'Build the interactive diagram from the template', body: 'Copy `resources/template.html`, load only the allowlisted gstatic Tailwind script, use semantic theme tokens and keep the inline body transparent. Fill nodes, flows and `data-info`, then wire perspective tabs and `animated-dash` animation.' },
      { title: 'Verify against the checklist and deliver', body: 'Check that text fits, arrows never cross nodes, legend and color semantics agree, and light and dark themes stay readable. Actually test perspective switching, node clicks and SVG / PNG export.' },
    ],
    resumeTitle: 'Have an existing diagram to update?',
    resumeBody: 'Do not rebuild it from scratch. The skill makes targeted changes to the existing diagram:',
    resumePoints: [
      'Confirm that any added or changed component, port or protocol comes from a real file before editing nodes and flows.',
      'Keep existing perspective tabs and semantic colors; new flows follow existing conventions such as `--success` for primary/healthy paths and `--warning` for async or warning paths.',
      'After editing, recheck type size, overlaps, arrow direction and legend, and verify SVG / PNG export again.',
    ],
  },
  stack: {
    title: 'Runtime and template capabilities',
    lead: 'No backend services or build tools are required. The core is native HTML, SVG, CSS variables and browser APIs.',
    groups: [
      { name: 'Runtime', note: 'Delivered inside an Antigravity conversation', items: [{ name: 'Antigravity generative_ui' }, { name: 'HTML artifact' }, { name: 'agent-embed' }] },
      { name: 'Styling and theme', note: 'Follows the host’s light/dark mode', items: [{ name: 'tailwindcss.min.js', version: 'gstatic allowlist' }, { name: 'var(--card)' }, { name: 'var(--success)' }, { name: 'var(--warning)' }, { name: 'var(--chart-1..6)' }] },
      { name: 'Interaction and motion', note: 'Native SVG + CSS animation', items: [{ name: 'data-tags' }, { name: '.dimmed' }, { name: '.animated-dash' }, { name: 'data-info' }, { name: 'marker-end' }] },
      { name: 'Image export', note: 'One-click static files', items: [{ name: 'SVG export' }, { name: 'PNG export (2x)' }, { name: 'XMLSerializer' }, { name: 'Canvas 2D' }] },
    ],
    profilesTitle: 'Three output forms',
    profileColumns: { profile: 'Form', label: 'Purpose', desc: 'What it does' },
    profiles: [
      { profile: 'compact', label: 'Compact inline diagram', desc: 'About 430px total height or less: one toolbar row, the diagram and one detail line, embedded in Antigravity chat through `<agent-embed>`.' },
      { profile: 'standalone', label: 'Standalone side-pane artifact', desc: 'Used when the diagram exceeds about 450px tall, has more than 12 nodes or needs deep swimlanes. Link to the file instead of embedding it to avoid clipping and crowding.' },
      { profile: 'export', label: 'Static images', desc: 'Click the in-diagram buttons to export SVG or 2x PNG for READMEs, docs and slides. Theme variables are resolved to concrete colors during export.' },
    ],
    envTitle: 'Artifact and resource inventory',
    envColumns: { name: 'File / resource', service: 'Purpose' },
    env: [
      { name: 'SKILL.md', service: 'Triggers, workflow and verification checklist' },
      { name: 'references/design-patterns.md', service: 'Layout, color semantics, type size and anti-overlap rules' },
      { name: 'resources/template.html', service: 'Reusable interactive diagram template and export scripts' },
      { name: 'tailwindcss.min.js', service: 'The only external script loaded by the template (gstatic allowlist)' },
    ],
    envNote: 'No external CDN other than the allowlisted gstatic Tailwind script is loaded. Exported SVG and PNG resolve CSS variables to concrete colors, so they render correctly outside the host page.',
  },
  verify: {
    title: 'Acceptance and verification',
    lead: 'After generation, check the template constraints, then switch perspectives, click nodes and export images in a browser. These commands help catch hardcoded colors and unexpected external links.',
    commands: [
      { label: '1 · Check for hardcoded colors or :root fallbacks', code: 'grep -nE "#[0-9a-fA-F]{3,8}|:root\\s*\\{" diagram.html' },
      { label: '2 · Check loaded external resources', code: 'grep -nE "<script[^>]+src=|<link[^>]+href=" diagram.html' },
      { label: '3 · Open the artifact for interaction checks', code: 'python -m http.server 8000\n# Open diagram.html, switch modes, click nodes and test export' },
    ],
    checks: [
      { title: 'Facts', body: 'Every component, port, path and protocol can be traced to `compose.yaml`, routes, `.env.example` or source code; no module was invented.' },
      { title: 'Layout and type', body: 'Every node label fits inside its `<rect>` with padding; arrows never cross text; labels over lines have a pill background; no text is below 12px.' },
      { title: 'Interaction and modes', body: 'Perspective tabs switch between “All / Main flow / Async & external” and dim non-matching elements; clicking a node updates the bottom detail strip.' },
      { title: 'Theme and export', body: 'Text and lines stay readable in light and dark themes; exported SVG contains concrete colors instead of CSS variables; PNG is 2x with a solid background.' },
      { title: 'Delivery path', body: 'Compact diagrams embed through `<agent-embed src="file:///...">`; diagrams taller than about 450px or with more than 12 nodes ship as a standalone side-pane artifact link.' },
    ],
    resultTitle: 'Expected export self-check (excerpt)',
    resultCode: `{
  "diagram": "diagram.html",
  "exported": ["diagram.svg", "diagram.png"],
  "png_scale": 2,
  "modes": ["all", "main", "async"]
}`,
    resultNote: 'No output from the first command means there are no hardcoded colors or `:root` fallbacks; the second should list only the allowlisted gstatic Tailwind script. On Windows PowerShell use `Select-String` instead of `grep`.',
  },
  faq: {
    title: 'FAQ',
    lead: 'The scope and usage details of this skill, answered up front.',
    items: [
      { q: 'Does it need Node.js, Python or any CLI tool?', a: 'No. The package is just a guide, a design reference and an HTML template; the diagram only needs a browser. SVG and PNG export run entirely in browser scripts with no backend.' },
      { q: 'Does it only work in Antigravity?', a: 'The template relies on Antigravity `generative_ui` theme tokens and the allowlisted Tailwind script. It works as-is in Antigravity. Porting it to another host means replacing those tokens and the script loader; the interaction and export logic itself is plain HTML/SVG/JS.' },
      { q: 'What if the diagram is too large or has too many nodes?', a: 'Distill first: 2–3 boundary zones and 6–10 core nodes usually read best. Up to about 430px total height can be embedded as a compact diagram; above about 450px, beyond 12 nodes or with deep swimlanes, use a standalone side-pane artifact.' },
      { q: 'Why can’t I hardcode colors?', a: 'The diagram must follow the host’s light and dark themes. Semantic tokens such as `var(--card)` keep contrast in both, and the export script resolves computed CSS variables to concrete colors so static images remain correct.' },
      { q: 'Can it save exported images directly to disk?', a: 'Click Export SVG or Export PNG in the diagram to download the files; PNG is 2x resolution. If you explicitly ask for a standalone image file on disk instead of using the buttons, the skill may render or screenshot it, or point you to the built-in export buttons.' },
      { q: 'Does it read or modify my project code?', a: 'To ground the diagram in facts it reads config and source such as `compose.yaml`, routes, proxy functions and `.env.example`, but it does not modify business code. The deliverable is a standalone diagram artifact.' },
      { q: 'What are the arrow and color conventions?', a: 'Healthy/encrypted primary paths use solid `var(--success)`; async, warning or active proxy hops use animated dashed `var(--warning)`; core services use `var(--chart-1)`, edge/CDN `var(--chart-2)`, external third parties `var(--chart-3)`, errors/fallbacks `var(--error)`, and auxiliary CI/CD triggers dashed `var(--muted-foreground)`.' },
    ],
  },
  download: {
    title: 'Download and start diagramming',
    lead: 'The whole skill is one ZIP: the main guide, layout reference and complete HTML template. No other repository to fetch.',
    zipNote: 'Complete skill files · unzip and use',
    contentsTitle: 'What is inside',
    contents: [
      { path: 'SKILL.md', role: 'Main guide: triggers, fact-grounded five-step workflow, delivery forms and verification checklist' },
      { path: 'references/design-patterns.md', role: 'Layout and visual spec: semantic colors, architecture/flowchart layouts, type budgets and anti-overlap rules' },
      { path: 'resources/template.html', role: 'Interactive starter template: perspective tabs, animated flows, node details and SVG / PNG export' },
    ],
    closingTitle: 'Ready to try it?',
    closingBody: 'Download the skill, then tell your AI assistant: use `$animated-diagram` to draw the current system as an interactive architecture diagram.',
  },
};
