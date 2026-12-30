export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'subhead'; text: string }
  | { type: 'code'; label: string; code: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | { type: 'faq'; items: { q: string; a: string }[] };

export type GuideCopy = {
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  title: string;
  ui: {
    copy: string;
    copied: string;
    toc: string;
    allSkills: string;
    languageSwitch: string;
    languageText: string;
    github: string;
    relatedTitle: string;
    skillLabel: string;
    source: string;
  };
  sections: { id: string; title: string; blocks: GuideBlock[] }[];
};
