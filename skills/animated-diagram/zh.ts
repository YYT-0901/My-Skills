import type { SkillCopy } from '../../../tools/skill-types.ts';

export const zh: SkillCopy = {
  title: '交互动画架构图',
  tagline: '把真实系统画成一张能筛选视角、点击查看细节、带流动数据线的 SVG 架构图，并一键导出清晰的 SVG 与 2x PNG。',
  seoTitle: 'animated-diagram · 交互动画架构图与流程图技能',
  seoDescription:
    'animated-diagram 是一个可下载的 Agent Skill：读取真实配置与源码，生成 Antigravity 可交互的动画 SVG 架构图与流程图，支持视角筛选、节点详情和 SVG / PNG 导出。',
  hero: {
    kicker: '可视化图表 · Agent Skill',
    primaryCta: '下载技能包',
    secondaryCta: '查看使用方式',
    statLabels: { files: '技能文件', scripts: '导出脚本', stages: '设计步骤', java: '导出格式' },
    packageTitle: '技能包内容',
    packageCaption: '一个 ZIP 包含主说明、布局规范与可复用的 HTML/SVG 模板。',
  },
  ui: {
    back: '全部技能',
    home: '技能库首页',
    download: '下载技能包',
    read: '阅读详情',
    copy: '复制',
    copied: '已复制',
    version: '版本',
    updated: '更新于',
    files: '文件',
    size: '大小',
    byline: '作者',
    source: '查看源文件',
    toc: '本页目录',
    onThisPage: '本页内容',
    navSkills: '全部技能',
    navGuide: '使用指南',
    languageSwitch: 'Switch to English',
    languageText: 'EN',
    github: '在 GitHub 上查看网站源码',
    footerNote: '把可复用的 AI 工作流，打包成可以下载的技能。',
    footerCredit: '由小白（Xiaobai）整理与维护',
  },
  capabilities: {
    title: '它能做什么',
    lead: '`animated-diagram` 把「画一张真正能讲清系统的图」变成可复用的 AI 工作流：先核对事实，再生成带视角切换、动画数据流和点击详情的 SVG 图表。',
    items: [
      {
        tag: '事实',
        title: '先读代码和配置，再落笔',
        body: '当图表描述代码库或部署时，技能会先检查 `compose.yaml`、路由、代理函数、`.env.example` 等真实文件，再提炼区域、节点与流向，不虚构组件、端口或协议。',
      },
      {
        tag: '交互',
        title: '动画数据流与视角筛选',
        body: '模板内置 `.animated-dash` 流量线、`data-tags` 视角标签和 `.dimmed` 淡化效果。用户可以在「全部 / 主流程 / 异步外部」等视角间切换，聚焦一条链路而不被次要连线干扰。',
      },
      {
        tag: '详情',
        title: '点击节点查看实现细节',
        body: '每个 `.arch-node` 都可以通过 `data-info` 附带端口、路径、配置或依赖说明；点击后在底部详情栏显示，图表本身就是可以探索的文档。',
      },
      {
        tag: '导出',
        title: '一键导出 SVG 与 2x PNG',
        body: '模板保留「导出 SVG」「导出 PNG」按钮：导出前把 `var(--*)` 主题变量解析成实际颜色，SVG 保持矢量，PNG 以 2x 分辨率绘制在实色背景上，可直接放进 README、文档或幻灯片。',
      },
      {
        tag: '主题',
        title: '只使用语义主题变量',
        body: '颜色统一来自 `var(--card)`、`var(--background)`、`var(--foreground)`、`var(--success)`、`var(--warning)` 与 `var(--chart-1..6)` 等 Antigravity 主题 token，浅色和深色模式都能保持可读对比度。',
      },
      {
        tag: '交付',
        title: '按尺寸选择合适形态',
        body: '紧凑图（总高约 430px 以内）作为可内嵌的 `generative_ui` HTML artifact；更大或超过 12 个节点的图作为独立侧栏 artifact 交付，避免在聊天窗口里裁切或难以阅读。',
      },
    ],
    fit: [
      {
        label: '适合',
        use: true,
        items: [
          '系统架构、云部署拓扑、代理链路、请求生命周期、CI/CD 流水线和数据流图。',
          '需要在 Antigravity 对话里直接嵌入、可点击探索并能导出静态图片的架构说明。',
          '希望图表跟随宿主浅色/深色主题，同时交付 SVG 与高清 PNG 两种格式。',
        ],
      },
      {
        label: '不适合',
        use: false,
        items: [
          '需要实时连接监控数据或自动更新指标的可视化大屏；本技能生成的是静态结构图 artifact。',
          '依赖自动布局的超大规模图（几十上百个节点）或复杂时序图；它更适合 2–3 个区域、6–10 个核心节点的清晰表达。',
          '无法运行 Antigravity `generative_ui`、也不能加载允许的 Tailwind 脚本的环境；主题变量与模板交互将不可用。',
        ],
      },
    ],
  },
  quickstart: {
    title: '快速开始',
    lead: '先按[《如何使用 Agent Skill》](../../guide/) 把技能装好，再在对话里描述要画的系统。下面的示例是在支持 `generative_ui` 的 Antigravity / 编程助手环境中的用法。',
    steps: [
      {
        title: '描述要画的系统与视角',
        body: '直接说明图的对象、数据来源和想看的视角，也可以使用 `$animated-diagram` 点名技能。它会先读取相关配置和源码，再按紧凑图或独立侧栏 artifact 交付。',
        code: '请用 $animated-diagram 读取当前仓库的 compose.yaml、路由和 .env.example，\n画一张系统架构图：包含边缘网关、核心服务、数据库和外部回调，\n提供「全部 / 主流程 / 异步外部」三个视角，并保留 SVG / PNG 导出。',
        codeLabel: '对话示例',
      },
      {
        title: '交互检查并导出图片',
        body: '切换顶部视角观察主链路与异步链路，点击节点查看底部详情。确认文字没有溢出、箭头方向正确后，点击「导出 SVG」或「导出 PNG」保存静态图。',
      },
    ],
    prompt: {
      title: '想先确认模板长什么样？',
      body: '技能包里的 `resources/template.html` 是一份可直接打开的完整示例，包含视角切换、节点详情、动画流量线和导出脚本。',
      code: '<agent-embed src="file:///<artifact_path>/<diagram-name>.html"></agent-embed>',
      codeLabel: 'html · 紧凑图内嵌方式',
    },
  },
  usage: {
    title: '交互方式与模板约定',
    lead: '图表由技能基于 `resources/template.html` 生成，再按系统内容替换节点和连线。它没有命令行参数；理解模板中的几个数据属性和交互钩子，就能判断产物是否按约定工作。',
    paramsTitle: '模板关键约定',
    columns: { flag: '元素 / 属性', value: '取值', required: '必需', desc: '作用' },
    params: [
      { flag: 'viewBox', value: '画布尺寸', required: '是', desc: '默认 `0 0 880 320`；紧凑图总高控制在约 430px 以内，超出则改为独立侧栏 artifact。' },
      { flag: 'data-tags', value: '空格分隔的视角名', required: '是', desc: '例如 `all main async`；切换视角时，不在标签里的节点和连线加上 `.dimmed` 变淡。' },
      { flag: 'data-info', value: '节点说明', required: '否', desc: '点击 `.arch-node` 后在底部详情栏显示，适合写端口、路径、配置依据或职责边界。' },
      { flag: '.animated-dash', value: 'CSS 类', required: '否', desc: '给主链路或异步事件加上流动虚线动画；导出 SVG / PNG 时会保留为静态虚线。' },
      { flag: 'marker-end', value: 'SVG marker', required: '是', desc: '箭头必须指向真实流量或控制流方向，并与图例中的颜色、实线/虚线含义一致。' },
      { flag: 'var(--...)', value: '语义主题 token', required: '是', desc: '使用 `--card`、 `--background`、 `--primary`、 `--success`、 `--warning`、 `--chart-1..6` 等变量，不写死深色/浅色 hex。' },
      { flag: '#export-svg', value: '按钮 id', required: '是', desc: '内置导出脚本（另有 `#export-png`）；SVG 会解析 CSS 变量为实际颜色，PNG 以 2x 输出并带实色主题背景。' },
      { flag: '<svg> 外层容器', value: '`overflow-x-auto`', required: '是', desc: 'SVG 保持可读的最小宽度（模板为 `min-w-[740px]`），窄屏横向滚动而不是缩小文字。' },
    ],
    note: '技能只生成图表 artifact，不修改业务代码，也不会连接实时监控数据源。图表中的组件、端口、协议和路径必须来自实际配置或源码。',
  },
  structure: {
    title: '技能包与图表结构',
    lead: '技能包只有三个文件，结构清晰：一份主说明、一份布局与视觉规范，以及一份带交互与导出能力的起始模板。',
    treeTitle: '技能包目录',
    tree: `animated-diagram/
├── SKILL.md                    # 触发条件、五步工作流与交付清单
├── references/
│   └── design-patterns.md      # 布局坐标、配色语义、字号与防重叠规则
└── resources/
    └── template.html           # 可复制的 HTML/SVG 模板 + 导出脚本`,
    treeNote: '产物是一个独立的 HTML artifact：SVG 在中间，上方是视角标签与图例，下方是节点详情栏。紧凑图通过 `<agent-embed>` 内嵌到对话，大图作为侧栏 artifact 打开。',
    boundaryTitle: '模板中的职责划分',
    modules: [
      { pkg: 'SKILL.md', role: '主说明', body: '定义何时触发技能、如何从代码和配置提炼事实、紧凑图与独立侧栏图的判断，以及交付前检查清单。' },
      { pkg: 'references/design-patterns.md', role: '布局与视觉规范', body: '给出架构/部署三列布局、流程图与状态机图形、主题色语义、最小字号和文字宽度预算，避免节点重叠与连线穿字。' },
      { pkg: 'resources/template.html', role: '交互模板', body: '提供单行工具栏、`data-tags` 视角切换、`.animated-dash` 动画、点击详情条，以及把 CSS 变量固化为实际颜色的 SVG / 2x PNG 导出脚本。' },
      { pkg: '<diagram>.html', role: '生成的图表 artifact', body: '包含 `#diagram-svg`、视角按钮组、底部 `#detail-bar` 和导出按钮；保留允许的 Tailwind 脚本，不引入其他外部 CDN。' },
    ],
    rulesTitle: '交付前的硬约束',
    rules: [
      '**只用语义主题变量**：颜色全部来自 `var(--card)`、`var(--background)`、`var(--foreground)`、`var(--success)`、`var(--warning)`、`var(--chart-1..6)` 等 Antigravity token，不写死 hex，也不声明 `:root` 回退色。',
      '**文字至少 12px**：HTML 与 SVG 中不能出现更小的字号；节点宽度按「中文字符 × 13 + ASCII 字符 × 7.5 + 24」估算，高度按「行数 × 20 + 24」留足余量。',
      '**连线和标签不打架**：箭头必须绕开节点矩形，不能穿过文字；需要跨线标注时加一个带底色的药丸背景。',
      '**保持轻量交互**：顶栏只占一行，包含视角标签、图例和导出按钮；`<svg>` 外层使用 `overflow-x-auto` 与合理的最小宽度。',
      '**事实优先**：不编造组件、端口或协议；次级曲线在「全部」视角下过于拥挤时，可在专属视角里再显示。',
    ],
  },
  workflow: {
    title: '五步生成流程',
    lead: '技能不会直接套模板，而是先理解系统，再决定图的边界、布局和交互视角。',
    steps: [
      { title: '从真实文件中提取事实', body: '图表描述代码库或部署时，先检查 `compose.yaml`、路由、代理函数、`.env.example` 和相关源码，确认组件、端口、路径与协议。' },
      { title: '提炼区域、节点与流向', body: '把系统收敛为 2–3 个边界区域、6–10 个核心节点，每个节点 2–4 行短文本；用不同线型区分主路径、异步/告警路径和辅助触发，并准备 3–4 个视角标签。' },
      { title: '选择布局与交付形态', body: '读取 `references/design-patterns.md`：架构/部署图使用三列布局，流程图使用横向步骤或双泳道。总高不超过约 430px 的紧凑图通过 `<agent-embed>` 内嵌；更大或更复杂的图作为独立侧栏 artifact。' },
      { title: '基于模板实现交互图表', body: '复制 `resources/template.html`，只加载允许的 gstatic Tailwind 脚本，使用语义主题变量并保持透明内联 body。填充节点、连线和 `data-info`，配置视角标签与 `animated-dash` 动画。' },
      { title: '按检查清单验收后交付', body: '检查文字是否溢出、箭头是否穿过节点、图例和颜色语义是否一致、浅色与深色主题是否可读，并实际测试视角切换、节点点击和 SVG / PNG 导出。' },
    ],
    resumeTitle: '已有图表需要修改？',
    resumeBody: '不要整张推倒重来。技能会在现有图表上做增量更新：',
    resumePoints: [
      '先核对新增或变更的组件、端口、协议是否来自实际文件，再修改节点和连线。',
      '保留已有视角标签和语义颜色；新增流向沿用「成功/主路用 `--success`、异步/告警用 `--warning`」等既有约定。',
      '修改后重新检查字号、防重叠、箭头方向和图例，并再次验证 SVG / PNG 导出。',
    ],
  },
  stack: {
    title: '运行环境与模板能力',
    lead: '这个技能不依赖后端服务或构建工具，核心是原生 HTML、SVG、CSS 变量与浏览器自带 API。',
    groups: [
      { name: '运行环境', note: '在 Antigravity 对话里交付', items: [{ name: 'Antigravity generative_ui' }, { name: 'HTML artifact' }, { name: 'agent-embed' }] },
      { name: '样式与主题', note: '跟随宿主浅色/深色模式', items: [{ name: 'tailwindcss.min.js', version: 'gstatic allowlist' }, { name: 'var(--card)' }, { name: 'var(--success)' }, { name: 'var(--warning)' }, { name: 'var(--chart-1..6)' }] },
      { name: '交互与动画', note: '原生 SVG + CSS 动画', items: [{ name: 'data-tags' }, { name: '.dimmed' }, { name: '.animated-dash' }, { name: 'data-info' }, { name: 'marker-end' }] },
      { name: '图片导出', note: '一键生成静态文件', items: [{ name: '导出 SVG' }, { name: '导出 PNG (2x)' }, { name: 'XMLSerializer' }, { name: 'Canvas 2D' }] },
    ],
    profilesTitle: '三种产物形态',
    profileColumns: { profile: '形态', label: '用途', desc: '说明' },
    profiles: [
      { profile: 'compact', label: '紧凑内嵌图', desc: '总高约 430px 以内：1 行工具栏 + 图表 + 1 行详情，在 Antigravity 对话里通过 `<agent-embed>` 内嵌显示。' },
      { profile: 'standalone', label: '独立侧栏 artifact', desc: '总高超过 450px、节点超过 12 个或包含深泳道时使用，不在对话里内嵌，而是链接到独立文件，避免裁切和拥挤。' },
      { profile: 'export', label: '静态图片', desc: '点击图内按钮导出 SVG 或 2x PNG，用于 README、文档与幻灯片；导出时把主题变量解析为实际颜色。' },
    ],
    envTitle: '产物与资源清单',
    envColumns: { name: '文件 / 资源', service: '作用' },
    env: [
      { name: 'SKILL.md', service: '触发条件、工作流与验收清单' },
      { name: 'references/design-patterns.md', service: '布局、配色、字号与防重叠规则' },
      { name: 'resources/template.html', service: '可直接复制的交互图表模板与导出脚本' },
      { name: 'tailwindcss.min.js', service: '模板唯一加载的外部脚本（gstatic allowlist）' },
    ],
    envNote: '除允许的 gstatic Tailwind 脚本外，不引入其他外部 CDN。导出的 SVG / PNG 会把 CSS 变量解析成实际颜色，脱离宿主页面后仍可正常显示。',
  },
  verify: {
    title: '验收与验证',
    lead: '生成后先检查模板约束，再在浏览器中实际切换视角、点击节点并导出图片。下面几条命令可以帮助快速排查硬编码颜色和外部链接。',
    commands: [
      { label: '1 · 检查是否写死颜色或声明 :root 回退', code: 'grep -nE "#[0-9a-fA-F]{3,8}|:root\\s*\\{" diagram.html' },
      { label: '2 · 检查加载的外部脚本', code: 'grep -nE "<script[^>]+src=|<link[^>]+href=" diagram.html' },
      { label: '3 · 打开产物做交互验收', code: 'python -m http.server 8000\n# 打开 diagram.html，依次切换视角、点击节点并测试导出' },
    ],
    checks: [
      { title: '事实核对', body: '组件、端口、路径与协议都能在 `compose.yaml`、路由、`.env.example` 或源码中找到依据，没有凭空补充的模块。' },
      { title: '布局与文字', body: '每个节点文字都落在 `<rect>` 内并留有余量；箭头不穿过文字；跨线标签有底色药丸；所有字号不小于 12px。' },
      { title: '交互与视角', body: '视角标签能在「全部 / 主流程 / 异步外部」等模式间切换，非匹配元素正确变淡；点击节点会更新底部详情栏。' },
      { title: '主题与导出', body: '浅色与深色主题下文字和连线都清晰可读；导出的 SVG 中 CSS 变量已变成实际颜色，PNG 为 2x 且带实色背景。' },
      { title: '交付路径', body: '紧凑图通过 `<agent-embed src="file:///...">` 内嵌；超过约 450px 高或 12 个节点的长图作为独立侧栏 artifact 链接交付。' },
    ],
    resultTitle: '导出自检预期结果（节选）',
    resultCode: `{
  "diagram": "diagram.html",
  "exported": ["diagram.svg", "diagram.png"],
  "png_scale": 2,
  "modes": ["all", "main", "async"]
}`,
    resultNote: '第一步没有输出说明没有写死颜色或声明 `:root` 回退；第二步应只出现允许的 gstatic Tailwind 脚本。Windows PowerShell 中可以使用 `Select-String` 代替 `grep`。',
  },
  faq: {
    title: '常见问题',
    lead: '关于这个技能的适用范围与使用方式，先看这里。',
    items: [
      { q: '这个技能需要安装 Node.js、Python 或命令行工具吗？', a: '不需要。技能包只有说明、设计规范和一份 HTML 模板；运行图表只需要浏览器。导出的 SVG 与 PNG 也由浏览器内的脚本直接生成，不依赖后端。' },
      { q: '它只能在 Antigravity 里使用吗？', a: '模板依赖 Antigravity 的 `generative_ui` 主题变量与允许的 Tailwind 脚本。在 Antigravity 里可以原样使用；迁移到其他宿主时，需要替换主题变量和脚本加载方式，交互与导出逻辑本身是原生 HTML/SVG/JS。' },
      { q: '图表太大、节点太多怎么办？', a: '先收敛信息：通常 2–3 个边界区域、6–10 个核心节点最清晰。总高约 430px 以内可作为紧凑图内嵌；超过约 450px、超过 12 个节点或包含深泳道时，改为独立侧栏 artifact 交付。' },
      { q: '为什么不能写死颜色？', a: '图表要跟随宿主的浅色/深色主题。使用 `var(--card)` 等语义变量可以在两套主题下保持对比度；点击导出时脚本会把计算后的 CSS 变量解析成实际颜色，所以静态图片仍然正确。' },
      { q: '能直接把导出的图片保存到磁盘吗？', a: '在图表界面点击「导出 SVG」或「导出 PNG」即可下载文件，PNG 为 2x 分辨率。若你要求把独立图片文件保存到磁盘，而不是使用界面按钮，技能也可以选择渲染/截图，或提示使用内置导出按钮。' },
      { q: '它会读取或修改我的项目代码吗？', a: '为了基于事实画图，它会读取 `compose.yaml`、路由、代理函数、`.env.example` 等配置和源码，但不会修改业务代码；交付物是独立的图表 artifact。' },
      { q: '图里的箭头和颜色有什么约定？', a: '成功/健康/加密主路使用 `var(--success)` 实线，异步/告警/主代理路径使用 `var(--warning)` 动画虚线，核心服务使用 `var(--chart-1)`，边缘/CDN 使用 `var(--chart-2)`，外部第三方使用 `var(--chart-3)`，错误/回退使用 `var(--error)`。' },
    ],
  },
  download: {
    title: '下载并开始使用',
    lead: '整个技能只有一个 ZIP：主说明、布局规范与完整 HTML 模板都在里面，不需要再拉取其他仓库。',
    zipNote: '含完整技能文件 · 解压即用',
    contentsTitle: '技能包里有什么',
    contents: [
      { path: 'SKILL.md', role: '技能主说明：触发条件、从事实到图表的五步工作流、交付形态与验证清单' },
      { path: 'references/design-patterns.md', role: '布局与视觉规范：主题色语义、架构/流程图布局、字号与防重叠规则' },
      { path: 'resources/template.html', role: '交互式起始模板：视角切换、动画流量线、节点详情与 SVG / PNG 导出' },
    ],
    closingTitle: '准备好了吗？',
    closingBody: '下载技能包，然后对你的 AI 助手说：用 `$animated-diagram` 把当前系统画成交互式架构图。',
  },
};
