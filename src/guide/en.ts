import type { GuideCopy } from '../../tools/guide-types.ts';

export const en: GuideCopy = {
  seoTitle: 'How to use an Agent Skill · Install, invoke and update guide',
  seoDescription:
    'A practical guide by Xiaobai to using Agent Skills: download and unzip a skill into your assistant’s skills directory, invoke it in a prompt, and handle first runs, updates, removal and multiple skills.',
  kicker: 'Guide',
  title: 'How to use an Agent Skill',
  ui: {
    copy: 'Copy',
    copied: 'Copied',
    toc: 'Contents',
    allSkills: 'All skills',
    languageSwitch: '切换到中文',
    languageText: '中文',
    github: 'View site source on GitHub',
    relatedTitle: 'Keep exploring',
    skillLabel: 'Skill',
    source: 'View source',
  },
  sections: [
    {
      id: 'what',
      title: 'What a skill package is',
      blocks: [
        {
          type: 'p',
          text: 'An Agent Skill is a self-contained folder whose core is a `SKILL.md` file the AI can read. Its front matter declares `name` and `description`, which help a coding assistant decide whether to load the skill for the current task; when it does, the assistant reads the body plus any bundled scripts, templates or references.',
        },
        {
          type: 'p',
          text: 'Every ZIP in the library unpacks to a single folder named after the skill, such as `animated-diagram/`. Installing means placing that folder in a `skills` directory your assistant scans. Removing it is the uninstall — no installer or global command is needed.',
        },
        {
          type: 'list',
          items: [
            '`SKILL.md`: required. Triggers, input conventions, workflow and verification checklist.',
            '`scripts/`, `resources/`, `references/`, `assets/`: optional. Scripts, templates, specs or assets, depending on the skill.',
            'Packages are self-contained: no other repository is needed, and the unzipped folder can be committed with your project.',
          ],
        },
        {
          type: 'p',
          text: 'Each skill solves one kind of task. Before installing, read the skill article’s “What it does” and “Quick start” sections to make sure it fits the job.',
        },
      ],
    },
    {
      id: 'install',
      title: 'Download and install',
      blocks: [
        {
          type: 'p',
          text: 'Click the download button at the top or bottom of a skill article to get `<skill-name>.zip`. Unzip it into a `skills` directory your assistant reads. The location sets the scope: a project-level directory travels with the repository, while a user-level directory is available in every project.',
        },
        { type: 'subhead', text: 'Project install (committed with the repo)' },
        {
          type: 'code',
          label: 'shell · project install (animated-diagram example)',
          code: 'mkdir -p .agents/skills\nunzip animated-diagram.zip -d .agents/skills/\n# Result: .agents/skills/animated-diagram/SKILL.md',
        },
        { type: 'subhead', text: 'User install (available everywhere)' },
        {
          type: 'code',
          label: 'shell · user install (animated-diagram example)',
          code: 'mkdir -p ~/.agents/skills\nunzip animated-diagram.zip -d ~/.agents/skills/\n# Result: ~/.agents/skills/animated-diagram/SKILL.md',
        },
        {
          type: 'p',
          text: 'Replace `animated-diagram` in the examples with the skill you downloaded. On Windows PowerShell, use `Expand-Archive`, or extract the folder with your file manager:',
        },
        {
          type: 'code',
          label: 'powershell · project install',
          code: 'New-Item -ItemType Directory -Force .agents\\skills | Out-Null\nExpand-Archive .\\animated-diagram.zip -DestinationPath .agents\\skills',
        },
        {
          type: 'p',
          text: 'Different clients read skills from different directories. If your client is not listed below, check its documentation. The only requirements are placing the folder in its configured `skills` directory and keeping the `<skills dir>/<skill-name>/SKILL.md` structure.',
        },
        {
          type: 'table',
          columns: ['Client', 'Project directory', 'User directory'],
          rows: [
            ['Shared Agent Skills convention', '`.agents/skills/`', '`~/.agents/skills/`'],
            ['Claude Code', '`.claude/skills/`', '`~/.claude/skills/`'],
            ['OpenCode', '`.opencode/skills/`', '`~/.config/opencode/skills/`'],
          ],
        },
        {
          type: 'list',
          items: [
            'After extracting, check that `SKILL.md` is directly inside the skill folder — do not end up with an extra nested folder of the same name.',
            'For a quick trial you can also skip extracting and point the assistant at the downloaded `SKILL.md`; when scripts or templates are involved, install the whole folder into `skills`.',
            'Start a new conversation or restart the client after installing so the assistant rescans its skill list.',
          ],
        },
      ],
    },
    {
      id: 'invoke',
      title: 'Invoke it in a conversation',
      blocks: [
        {
          type: 'p',
          text: 'Once installed, the assistant can match the skill automatically from its `description`, or you can name it explicitly in the prompt. Clients that support `$` syntax accept `$<skill-name>`; when they do not, writing the skill name or the `SKILL.md` path works as well.',
        },
        {
          type: 'code',
          label: 'Prompt example · explicit invocation',
          code: 'Use $springboot-monolith to initialize a Spring Boot project:\nname order-hub, root package com.example.orderhub, Java 21,\nwith user and order domains, and verify that it starts.',
        },
        {
          type: 'code',
          label: 'Prompt example · describe the task',
          code: 'Read compose.yaml, the routes and .env.example in this repo,\nthen use animated-diagram to draw a system architecture diagram\nwith All / Main flow / Async & external perspectives\nand SVG / PNG export buttons.',
        },
        { type: 'subhead', text: 'Make the result more reliable' },
        {
          type: 'list',
          items: [
            '**State the goal and deliverable**: generate a project, draw a diagram or edit existing files, plus the output location and format.',
            '**Point to sources of truth**: config files, directories, requirements or existing paths instead of letting the assistant guess.',
            '**Add constraints**: versions, files that must not change, interfaces to preserve and acceptance criteria.',
            '**Review in stages**: ask for a plan or preview first, then confirm before files are written.',
          ],
        },
      ],
    },
    {
      id: 'first-run',
      title: 'A complete first run',
      blocks: [
        {
          type: 'p',
          text: 'When you use a skill for the first time, walk through this sequence — it usually takes a few minutes. The example uses `animated-diagram`; the flow is the same for every skill.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open the skill article and check what it fits, what it needs to run and what it does not do.',
            'Download the ZIP, extract it into a project-level or user-level `skills` directory and verify the `SKILL.md` nesting.',
            'Open your coding assistant at the project root, start a new conversation and let it rescan skills.',
            'Name the skill in your prompt and spell out the goal, source of truth and expected output.',
            'Go through the article’s “Acceptance and verification” list; refine the result in the same conversation if needed.',
          ],
        },
        {
          type: 'code',
          label: 'shell · check the install',
          code: 'ls .agents/skills/animated-diagram\n# SKILL.md  references  resources',
        },
        {
          type: 'p',
          text: 'If the assistant does not use the skill as expected, check the folder nesting and that `SKILL.md` exists, then name the skill explicitly in your prompt. Most “the skill is not showing up” cases come from an extra nested folder or a stale session.',
        },
      ],
    },
    {
      id: 'manage',
      title: 'Update, remove and combine skills',
      blocks: [
        {
          type: 'p',
          text: 'A skill is just a folder, so updating and removing it need no special commands. Keep only one copy in use at a time so a project-level install and a user-level install do not end up on different versions.',
        },
        {
          type: 'list',
          items: [
            '**Update**: delete the old folder before extracting the new ZIP to avoid stale files; check the version shown on the article first.',
            '**Remove**: delete the skill folder. Other skills and your project code are unaffected.',
            '**Combine**: each skill lives in its own folder; when two skills overlap, name the one you want in the prompt.',
            '**Share**: commit a project-level `.agents/skills/` directory so teammates use the same version.',
            '**Safety**: scripts and templates run on your machine. Read `SKILL.md` and any scripts before installing, and only install skills from sources you trust.',
          ],
        },
        {
          type: 'code',
          label: 'shell · replace with a new version',
          code: 'rm -rf .agents/skills/animated-diagram\nunzip animated-diagram.zip -d .agents/skills/',
        },
      ],
    },
    {
      id: 'faq',
      title: 'FAQ',
      blocks: [
        {
          type: 'faq',
          items: [
            {
              q: 'Does using a skill require an internet connection?',
              a: 'Downloading the package needs access to this site; once installed, the skill itself usually runs locally. If a skill’s guide mentions external services or extra dependencies, follow that skill’s article.',
            },
            {
              q: 'Must it go into `.agents/skills/`?',
              a: 'No. `.agents/skills/` is a common project-level convention, but different clients scan different directories. Put the skill in your client’s configured `skills` directory, such as `.claude/skills/` for Claude Code or `.opencode/skills/` for OpenCode.',
            },
            {
              q: 'Why did the assistant not trigger the skill automatically?',
              a: 'Start a new conversation or restart the client, confirm the nesting is `<skills dir>/<skill-name>/SKILL.md` with no extra folder, and then name the skill explicitly in your prompt.',
            },
            {
              q: 'Do I need to download and install it every time?',
              a: 'No. An install persists until you remove it or replace it with a newer version.',
            },
            {
              q: 'Can I install several skills at once?',
              a: 'Yes. Each skill uses its own folder and they do not interfere with one another; just do not give two skills the same folder name.',
            },
            {
              q: 'What if I cannot use the command line?',
              a: 'Use your system’s archive tool or file manager to extract the ZIP into the right directory — the commands are only examples. Then check that `<skill-name>/SKILL.md` exists.',
            },
          ],
        },
      ],
    },
  ],
};
