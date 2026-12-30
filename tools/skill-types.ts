export type Locale = 'zh' | 'en';

export type SkillMeta = {
  slug: string;
  name: string;
  order: number;
  version: string;
  updated: string;
  displayName: Record<Locale, string>;
  category: Record<Locale, string>;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  repoPath: string;
};

export type SkillCopy = {
  title: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    kicker: string;
    primaryCta: string;
    secondaryCta: string;
    statLabels: { files: string; scripts: string; stages: string; java: string };
    packageTitle: string;
    packageCaption: string;
  };
  ui: {
    back: string;
    home: string;
    download: string;
    read: string;
    copy: string;
    copied: string;
    version: string;
    updated: string;
    files: string;
    size: string;
    byline: string;
    source: string;
    toc: string;
    onThisPage: string;
    navSkills: string;
    navGuide: string;
    languageSwitch: string;
    languageText: string;
    github: string;
    footerNote: string;
    footerCredit: string;
  };
  capabilities: {
    title: string;
    lead: string;
    items: { tag: string; title: string; body: string }[];
    fit: { label: string; use: boolean; items: string[] }[];
  };
  quickstart: {
    title: string;
    lead: string;
    steps: { title: string; body: string; code?: string; codeLabel?: string }[];
    prompt: { title: string; body: string; code: string; codeLabel: string };
  };
  usage: {
    title: string;
    lead: string;
    builder?: {
      title: string;
      fields: {
        target: { label: string; value: string; hint: string };
        name: { label: string; value: string; hint: string };
        group: { label: string; value: string; hint: string };
        package: { label: string; placeholder: string; hint: string };
        java: { label: string; hint: string };
        modules: { label: string; value: string; hint: string };
        dryRun: { label: string; hint: string };
      };
      outputLabel: string;
      note: string;
    };
    paramsTitle: string;
    columns: { flag: string; value: string; required: string; desc: string };
    params: { flag: string; value: string; required: string; desc: string }[];
    note: string;
  };
  structure: {
    title: string;
    lead: string;
    treeTitle: string;
    tree: string;
    treeNote: string;
    boundaryTitle: string;
    modules: { pkg: string; role: string; body: string }[];
    rulesTitle: string;
    rules: string[];
  };
  workflow: {
    title: string;
    lead: string;
    steps: { title: string; body: string }[];
    resumeTitle: string;
    resumeBody: string;
    resumePoints: string[];
  };
  stack: {
    title: string;
    lead: string;
    groups: { name: string; note: string; items: { name: string; version?: string }[] }[];
    profilesTitle: string;
    profileColumns: { profile: string; label: string; desc: string };
    profiles: { profile: string; label: string; desc: string }[];
    envTitle: string;
    envNote: string;
    envColumns: { name: string; service: string };
    env: { name: string; service: string }[];
  };
  verify: {
    title: string;
    lead: string;
    commands: { label: string; code: string }[];
    checks: { title: string; body: string }[];
    resultTitle: string;
    resultCode: string;
    resultNote: string;
  };
  faq: {
    title: string;
    lead: string;
    items: { q: string; a: string }[];
  };
  download: {
    title: string;
    lead: string;
    zipNote: string;
    contentsTitle: string;
    contents: { path: string; role: string }[];
    closingTitle: string;
    closingBody: string;
  };
};
