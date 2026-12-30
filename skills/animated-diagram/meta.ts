import type { SkillMeta } from '../../../tools/skill-types.ts';

export const meta: SkillMeta = {
  slug: 'animated-diagram',
  name: 'animated-diagram',
  order: 2,
  version: '1.0.0',
  updated: '2026-12',
  displayName: {
    zh: '交互动画架构图',
    en: 'Interactive Animated Diagrams',
  },
  category: {
    zh: '可视化图表',
    en: 'Diagramming',
  },
  summary: {
    zh: '把代码库、部署拓扑或业务流程画成可交互的动画 SVG 架构图与流程图，支持视角筛选、点击查看详情，并一键导出 SVG / 2x PNG。',
    en: 'Turn a codebase, deployment topology or workflow into an interactive animated SVG diagram with perspective filters, click-to-inspect details, and one-click SVG / 2x PNG export.',
  },
  highlights: {
    zh: ['交互式 SVG', '多视角筛选', '一键导出 PNG'],
    en: ['Interactive SVG', 'Perspective filters', 'One-click PNG export'],
  },
  repoPath: 'skill-sources/animated-diagram',
};
