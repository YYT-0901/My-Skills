import type { SkillMeta } from '../../../tools/skill-types.ts';

export const meta: SkillMeta = {
  slug: 'springboot-monolith',
  name: 'springboot-monolith',
  order: 1,
  version: '1.0.0',
  updated: '2026-12',
  displayName: {
    zh: 'Spring Boot 单体多模块工程',
    en: 'Spring Boot Monolith by Domain',
  },
  category: {
    zh: '后端脚手架',
    en: 'Backend Scaffolding',
  },
  summary: {
    zh: '一句话生成标准的 Spring Boot 单体多模块项目：一个 POM、一个启动类，按业务域分包，并附带完整依赖、配置和 AI 协作骨架。',
    en: 'Generate a standard Spring Boot monolith with one POM, one entry point, domain-based packages, a complete dependency set, and an AI-ready collaboration scaffold.',
  },
  highlights: {
    zh: ['单 POM 多模块', '48 个项目模板', '内置 AI 协作骨架'],
    en: ['One POM', '48 project templates', 'AI-ready scaffold'],
  },
  repoPath: 'skill-sources/springboot-monolith',
};
