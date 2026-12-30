import type { GuideCopy } from '../../tools/guide-types.ts';

export const zh: GuideCopy = {
  seoTitle: '如何使用 Agent Skill · 安装、调用与更新指南',
  seoDescription:
    '小白整理的 Agent Skill 使用指南：下载并解压技能包到编程助手的 skills 目录，在对话里点名调用，并了解首次使用、更新、卸载和多技能共存的方法。',
  kicker: '使用指南',
  title: '如何使用 Agent Skill',
  ui: {
    copy: '复制',
    copied: '已复制',
    toc: '本页目录',
    allSkills: '全部技能',
    languageSwitch: 'Switch to English',
    languageText: 'EN',
    github: '在 GitHub 上查看网站源码',
    relatedTitle: '继续了解',
    skillLabel: '技能',
    source: '查看源文件',
  },
  sections: [
    {
      id: 'what',
      title: '先认识技能包',
      blocks: [
        {
          type: 'p',
          text: 'Agent Skill 是一个独立文件夹，核心是一份给 AI 阅读的 `SKILL.md`。文件开头的 front matter 写着 `name` 和 `description`，编程助手会根据描述判断当前任务是否需要加载这个技能；需要时再读取正文和随包附带的脚本、模板或参考资料。',
        },
        {
          type: 'p',
          text: '技能库里的每个 ZIP 解压后都只有一个同名文件夹，例如 `animated-diagram/`。安装就是把这个文件夹放进编程助手会扫描的 `skills` 目录；卸载就是删掉它，不需要安装器或全局命令。',
        },
        {
          type: 'list',
          items: [
            '`SKILL.md`：必需。触发条件、参数约定、工作流程与验收清单。',
            '`scripts/`、`resources/`、`references/`、`assets/`：可选。脚本、模板、规范或素材；是否包含以具体技能为准。',
            '技能包自包含：不需要再从其他仓库拉取模板，解压后的文件夹可以随项目一起提交。',
          ],
        },
        {
          type: 'p',
          text: '一个技能只解决一类任务。开始前先看技能文章里的「它能做什么」和「快速开始」，确认它适合当前场景，再下载安装。',
        },
      ],
    },
    {
      id: 'install',
      title: '下载并安装',
      blocks: [
        {
          type: 'p',
          text: '在技能文章顶部或底部点击下载按钮，得到 `<技能名>.zip`。解压到编程助手读取的 `skills` 目录即可。安装位置决定作用范围：项目级目录跟随仓库，适合只在这个项目里使用；用户级目录对所有项目生效。',
        },
        { type: 'subhead', text: '项目级安装（跟随仓库）' },
        {
          type: 'code',
          label: 'shell · 项目内安装（以 animated-diagram 为例）',
          code: 'mkdir -p .agents/skills\nunzip animated-diagram.zip -d .agents/skills/\n# 结果：.agents/skills/animated-diagram/SKILL.md',
        },
        { type: 'subhead', text: '用户级安装（所有项目可用）' },
        {
          type: 'code',
          label: 'shell · 用户目录安装（以 animated-diagram 为例）',
          code: 'mkdir -p ~/.agents/skills\nunzip animated-diagram.zip -d ~/.agents/skills/\n# 结果：~/.agents/skills/animated-diagram/SKILL.md',
        },
        {
          type: 'p',
          text: '把示例里的 `animated-diagram` 换成你下载的技能名即可。Windows PowerShell 可以用 `Expand-Archive` 解压，或者直接用文件管理器把文件夹放到对应目录：',
        },
        {
          type: 'code',
          label: 'powershell · 项目内安装',
          code: 'New-Item -ItemType Directory -Force .agents\\skills | Out-Null\nExpand-Archive .\\animated-diagram.zip -DestinationPath .agents\\skills',
        },
        {
          type: 'p',
          text: '不同客户端读取技能的目录不同。如果下面没有你的客户端，请查它的文档；关键只有两点：放在它配置的 `skills` 目录下，并保持 `<skills 目录>/<技能名>/SKILL.md` 的层级。',
        },
        {
          type: 'table',
          columns: ['客户端', '项目级目录', '用户级目录'],
          rows: [
            ['通用 Agent Skills 约定', '`.agents/skills/`', '`~/.agents/skills/`'],
            ['Claude Code', '`.claude/skills/`', '`~/.claude/skills/`'],
            ['OpenCode', '`.opencode/skills/`', '`~/.config/opencode/skills/`'],
          ],
        },
        {
          type: 'list',
          items: [
            '解压后先确认目录里直接能看到 `SKILL.md`，不要多套一层同名文件夹。',
            '临时试用也可以不解压，直接让助手读取下载后的 `SKILL.md`；但用到脚本或模板时仍建议完整放进 `skills` 目录。',
            '安装后新开一个会话或重启客户端，让助手重新扫描技能列表。',
          ],
        },
      ],
    },
    {
      id: 'invoke',
      title: '在对话里调用',
      blocks: [
        {
          type: 'p',
          text: '技能装好后，助手会按 `description` 自动匹配任务，也可以在提示词里显式点名。支持 `$` 语法的客户端可以直接写 `$<技能名>`；不支持时，写出技能名称或 `SKILL.md` 路径同样有效。',
        },
        {
          type: 'code',
          label: '对话示例 · 显式点名',
          code: '请用 $springboot-monolith 初始化一个 Spring Boot 项目：\n项目名 order-hub，根包 com.example.orderhub，Java 21，\n包含 user 和 order 两个业务模块，并完成启动验证。',
        },
        {
          type: 'code',
          label: '对话示例 · 描述任务',
          code: '读取当前仓库的 compose.yaml、路由和 .env.example，\n用 animated-diagram 画一张系统架构图，\n提供「全部 / 主流程 / 异步外部」三个视角，并保留 SVG / PNG 导出。',
        },
        { type: 'subhead', text: '让结果更稳定' },
        {
          type: 'list',
          items: [
            '**写清目标与产物**：要生成项目、图表还是修改已有文件，以及输出位置和格式。',
            '**给出事实来源**：配置、目录、需求文档或现有文件路径，避免助手猜测。',
            '**说明约束**：版本、不能改动的文件、必须保留的接口或验收标准。',
            '**分步核对**：先让助手列出计划或预览结果，确认后再写入文件。',
          ],
        },
      ],
    },
    {
      id: 'first-run',
      title: '一次完整的首次使用',
      blocks: [
        {
          type: 'p',
          text: '第一次使用某个技能时，按下面的顺序走一遍，通常几分钟就能完成。下面仍以 `animated-diagram` 为例，其他技能的流程相同。',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '打开技能文章，确认适用场景、运行环境和它不会做什么。',
            '点击下载 ZIP，解压到项目级或用户级 `skills` 目录，并核对 `SKILL.md` 层级。',
            '在项目根目录打开编程助手，新开会话，让助手重新扫描技能。',
            '在提示词里点名技能，写清任务目标、事实来源和期望产物。',
            '按文章的「验收与验证」逐项检查结果；需要调整时直接在同一会话里继续修改。',
          ],
        },
        {
          type: 'code',
          label: 'shell · 检查安装结果',
          code: 'ls .agents/skills/animated-diagram\n# SKILL.md  references  resources',
        },
        {
          type: 'p',
          text: '如果助手没有按预期调用技能，先确认目录层级和 `SKILL.md` 是否存在，再在提示词里显式写出技能名。大多数“看不到技能”的情况，都是多解压了一层目录或没有新开会话。',
        },
      ],
    },
    {
      id: 'manage',
      title: '更新、卸载与多技能共存',
      blocks: [
        {
          type: 'p',
          text: '技能就是普通文件夹，更新和卸载都不需要特殊命令。同一时间只保留一份正在使用的副本，避免项目级和用户级装着不同版本。',
        },
        {
          type: 'list',
          items: [
            '**更新**：先删除旧文件夹，再解压新版 ZIP，避免旧文件残留；更新前可对比文章里的版本号。',
            '**卸载**：删除对应的技能文件夹即可，不影响其他技能或项目代码。',
            '**共存**：每个技能独立成文件夹，互不干扰；职责相近时在提示词里点名要用哪一个。',
            '**共享**：把项目级 `.agents/skills/` 提交到仓库，团队成员就会使用同一版本。',
            '**安全**：技能里的脚本和模板会在本机执行。安装前先阅读 `SKILL.md` 和脚本，只安装你信任的来源。',
          ],
        },
        {
          type: 'code',
          label: 'shell · 替换为新版本',
          code: 'rm -rf .agents/skills/animated-diagram\nunzip animated-diagram.zip -d .agents/skills/',
        },
      ],
    },
    {
      id: 'faq',
      title: '常见问题',
      blocks: [
        {
          type: 'faq',
          items: [
            {
              q: '使用技能必须联网吗？',
              a: '下载技能包需要访问本站；装好后，技能本身通常在本地运行。若某个技能的说明提到需要调用外部服务或安装依赖，以该技能文章为准。',
            },
            {
              q: '一定要放在 `.agents/skills/` 吗？',
              a: '不一定。`.agents/skills/` 是通用的项目级约定，但不同客户端读取的目录不同。把技能放到你所用客户端配置的 `skills` 目录即可，例如 Claude Code 使用 `.claude/skills/`，OpenCode 使用 `.opencode/skills/`。',
            },
            {
              q: '为什么助手没有自动触发技能？',
              a: '先新开会话或重启客户端；再确认目录层级是 `<skills 目录>/<技能名>/SKILL.md`，没有多套一层文件夹；最后可以在提示词里显式点名技能。',
            },
            {
              q: '需要每次都重新下载和安装吗？',
              a: '不需要。安装一次后会一直可用，只有技能发布新版本或你想升级时才需要替换文件夹。',
            },
            {
              q: '能同时安装多个技能吗？',
              a: '可以。每个技能使用独立文件夹，互不影响；只是不要让两个技能使用同一个文件夹名。',
            },
            {
              q: '不方便用命令行怎么安装？',
              a: '用系统自带的解压工具或图形工具把 ZIP 解压到对应目录即可，命令只是示例。解压后同样检查 `<技能名>/SKILL.md` 是否存在。',
            },
          ],
        },
      ],
    },
  ],
};
