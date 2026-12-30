import type { SkillCopy } from '../../../tools/skill-types.ts';

export const zh: SkillCopy = {
  title: 'Spring Boot 单体多模块工程',
  tagline: '用一个 POM、一个启动类和一个 JAR，装下按业务域划分的模块——连同依赖、配置、文档与验收流程一起生成。',
  seoTitle: 'springboot-monolith · Spring Boot 单体多模块脚手架技能',
  seoDescription:
    'springboot-monolith 是一个可下载的 Agent Skill：一句话生成或续建 Spring Boot 3.5.4 单体多模块项目，自带 48 个项目模板、生成脚本和中文 AI 协作骨架。',
  hero: {
    kicker: '后端脚手架 · Agent Skill',
    primaryCta: '下载技能包',
    secondaryCta: '查看使用方式',
    statLabels: { files: '技能文件', scripts: '生成脚本', stages: '初始化阶段', java: 'Java 版本' },
    packageTitle: '技能包内容',
    packageCaption: '一个 ZIP 包含全部模板与脚本，解压即用。',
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
    lead: '`springboot-monolith` 不只是一个脚手架脚本。它把「怎么组织一个能长期维护的单体项目」写成了一套 AI 可以直接执行的约定。',
    items: [
      {
        tag: '生成',
        title: '一句话生成标准工程',
        body: '告诉 AI 项目名、组织标识、根包、Java 版本和业务模块，它会调用随技能分发的 `create_project.py` 渲染全部模板，不需要联网拉取模板仓库。',
      },
      {
        tag: '架构',
        title: '单体骨架，模块化边界',
        body: '整个项目只有一个 `pom.xml`、一个启动类和一个可执行 JAR。`common/`、`web/`、`infrastructure/` 与 `modules/<业务域>/` 位于同一棵源码树，模块边界由包而不是子工程划分。',
      },
      {
        tag: '依赖',
        title: '开箱即用的依赖组合',
        body: '根 POM 预置 Spring Boot 3.5.4、MyBatis-Plus、Redis、Sa-Token、RocketMQ、Elasticsearch、MinIO、springdoc、MapStruct、Hutool、Druid 与 Actuator，版本集中管理。',
      },
      {
        tag: '续建',
        title: '能续建，不覆盖已有工作',
        body: '目标目录非空时，它先读 `AGENTS.md`、`.memories/`、`.tasks/initialization.md` 和现有 POM，只补齐缺口并做局部修改，保留你的代码和版本历史。',
      },
      {
        tag: '协作',
        title: '为 AI 协作准备的工程骨架',
        body: '自动生成 `AGENTS.md`、八篇项目知识、需求与决策文档、初始化任务记录、工程与验证规则，以及项目级 `project-bootstrap` 技能。',
      },
      {
        tag: '验收',
        title: '带着证据交付',
        body: '内置六阶段流程和验收清单：核对唯一的 POM 与启动入口，执行 `mvn -B verify`，以 `local` 配置启动并请求 `/actuator/health`，最后把结果写入 `.tasks/initialization.md`。',
      },
    ],
    fit: [
      {
        label: '适合',
        use: true,
        items: [
          '从零开始一个新的 Spring Boot 后端项目，希望一开始就有清晰的分层与规范。',
          '接手一个只有部分骨架或初始化到一半的项目，需要按缺口补齐并验证。',
          '需要统一团队或多个 AI 会话的工程约定：同一套包结构、依赖、配置与交付记录。',
        ],
      },
      {
        label: '不适合',
        use: false,
        items: [
          '需要每个模块独立构建、独立版本发布或独立部署的 Maven 多模块工程（本技能刻意只保留一个 POM 和一个 JAR）。',
          '必须使用 Gradle、Quarkus、Micronaut 或其他非 Spring Boot 技术栈的项目。',
          '只想要几个代码片段、不打算生成完整工程与协作文档的临时需求。',
        ],
      },
    ],
  },
  quickstart: {
    title: '快速开始',
    lead: '先按[《如何使用 Agent Skill》](../../guide/) 把技能装好，再像平时提需求一样描述你的项目。下面以 Codex 的 `$springboot-monolith` 调用方式为例。',
    steps: [
      {
        title: '在对话里点名调用',
        body: '直接说出项目信息，或使用 Codex 的 `$springboot-monolith` 语法。技能会先确认目标目录、坐标、Java 版本和业务边界，再执行生成或续建。',
        code: '请用 $springboot-monolith 初始化一个 Spring Boot 项目：\n项目名 order-hub，根包 com.example.orderhub，Java 21，\n包含 user 和 order 两个业务模块，并完成启动验证。',
        codeLabel: '对话示例',
      },
      {
        title: '检查生成结果',
        body: '技能会遵循生成项目里的 `docs/bootstrap.md`，推进六个初始化阶段，并在 `.tasks/initialization.md` 记录每一步的命令、结果与未验证项。你只需核对产物，然后开始写业务。',
      },
    ],
    prompt: {
      title: '想先看一眼再生成？',
      body: '生成器支持 `--dry-run`，只列出将要创建的文件，不写入任何内容。',
      code: 'python "springboot-monolith/scripts/create_project.py" "./order-hub" --name order-hub --modules user,order --dry-run',
      codeLabel: 'shell · 仅预览',
    },
  },
  usage: {
    title: '命令与参数',
    lead: '技能在内部调用随包分发的 Python 生成器。你也可以直接运行它，或用下面的生成器拼出自己需要的命令。脚本只依赖 Python 3.9+ 标准库。',
    builder: {
      title: '拼出你的生成命令',
      fields: {
        target: { label: '目标目录', value: './order-hub', hint: '新目录或空目录；非空目录先让 AI 按续建流程核对' },
        name: { label: '项目标识 --name', value: 'order-hub', hint: '必填，小写字母、数字和连字符，例如 order-hub' },
        group: { label: '组织标识 --group', value: 'com.example', hint: '默认 com.example' },
        package: { label: '根包 --package', placeholder: '留空自动推导', hint: '留空时按组织标识加去掉连字符的项目标识生成' },
        java: { label: 'Java 版本 --java', hint: '生成器默认使用 17' },
        modules: { label: '业务域 --modules', value: 'user,order', hint: '英文逗号分隔；只做基础骨架时省略，默认为 system' },
        dryRun: { label: '仅预览 --dry-run', hint: '只列出文件路径，不写入磁盘' },
      },
      outputLabel: '生成的命令',
      note: '参数在生成前会被校验：项目标识、Maven 坐标、Java 包名和业务域名称不合法时，脚本会直接报错并保留已有文件。',
    },
    paramsTitle: '参数一览',
    columns: { flag: '参数', value: '取值', required: '必填', desc: '说明' },
    params: [
      { flag: 'target', value: '目标目录', required: '是', desc: '第一个位置参数。必须是新目录或空目录，不能是符号链接或联接目录。' },
      { flag: '--name', value: '项目标识', required: '是', desc: '会成为 Maven `artifactId` 和应用名，例如 `order-hub`。' },
      { flag: '--group', value: '组织标识', required: '否', desc: 'Maven `groupId`，默认 `com.example`。' },
      { flag: '--package', value: '根包名', required: '否', desc: '默认由 `group` 加上去掉连字符的 `name` 组成，例如 `com.example.orderhub`。' },
      { flag: '--java', value: '`17` / `21`', required: '否', desc: '写入 POM 的 `java.version`，默认 `17`。' },
      { flag: '--modules', value: '业务域列表', required: '否', desc: '英文逗号分隔，默认 `system`；每个业务域生成独立的 `controller`、`service`、`mapper`、`entity`、`dto` 包。' },
      { flag: '--dry-run', value: '开关', required: '否', desc: '只输出将要创建的文件路径，不创建目录或文件。' },
      { flag: '-h, --help', value: '开关', required: '否', desc: '显示中文帮助说明。' },
    ],
    note: '生成器不会下载依赖、创建 Git 仓库，也不会配置外部服务。首次构建时由 Maven 解析依赖。',
  },
  structure: {
    title: '生成的工程长什么样',
    lead: '以项目 `order-hub`、根包 `com.example.orderhub`、业务域 `user,order` 为例。整个项目只有一棵源码树。',
    treeTitle: '目录结构',
    tree: `order-hub/
├── pom.xml                     # 唯一的 POM，统一管理依赖与插件
├── src/
│   ├── main/
│   │   ├── java/com/example/orderhub/
│   │   │   ├── Application.java        # 唯一的启动类
│   │   │   ├── common/                 # 统一返回体、错误码、业务异常
│   │   │   ├── web/                    # 全局异常处理
│   │   │   ├── infrastructure/         # Redis、MinIO、MyBatis-Plus 适配
│   │   │   └── modules/
│   │   │       ├── user/               # controller / service / mapper / entity / dto
│   │   │       └── order/
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       └── application-local.yml
│   └── test/java/com/example/orderhub/ApplicationTests.java
├── .agents/                    # 规则、项目技能、MCP 说明
├── .memories/                  # 八篇项目知识与索引
├── .tasks/                     # 初始化记录与任务模板
├── docs/                       # 需求来源、需求摘要、技术决策、初始化指南
├── AGENTS.md                   # 协作入口
└── README.md`,
    treeNote: '所有 Java 包都从 `src/main/java/<根包路径>/` 开始。新增业务域时，只需在 `modules/` 下增加一个按相同分层组织的包，不用改 Maven 结构。',
    boundaryTitle: '包职责与依赖方向',
    modules: [
      { pkg: 'common/', role: '共享内核', body: '统一返回体 `Result`、错误码和业务异常，只放与具体业务无关、可复用的代码，不得反向依赖业务包。' },
      { pkg: 'web/', role: 'HTTP 边界', body: '全局异常处理与响应映射，把业务异常转换成统一的 HTTP 响应结构。' },
      { pkg: 'infrastructure/', role: '技术适配', body: '集中放置 Redis 配置与服务、MinIO 客户端、MyBatis-Plus 配置等技术适配代码。' },
      { pkg: 'modules/<domain>/', role: '业务模块', body: '每个业务域拥有自己的 `controller`、`service`、`mapper`、`entity`、`dto`。跨域协作只依赖对方公开的服务契约，不直接调用其他模块的 Mapper。' },
    ],
    rulesTitle: '三条硬约束',
    rules: [
      '**一个 POM**：不创建子 POM、根目录下的业务子工程或额外的启动类。',
      '**一个启动类**：`Application` 位于根包，自动扫描所有子包。',
      '**测试同构**：`src/test/java` 与源码包保持相同结构；需要 XML 映射时放到 `src/main/resources/mapper/<业务包>/`。',
    ],
  },
  workflow: {
    title: '生成之后：六阶段初始化流程',
    lead: '生成文件只是开始。生成项目里的 `docs/bootstrap.md` 定义了后续六个阶段，AI 会按进度记录逐项完成，而不是假装全部通过。',
    steps: [
      { title: '需求梳理', body: '保留原始需求来源，在 `docs/requirements/project.md` 中登记编号、范围和可观察的验收条件；缺失信息注明影响。' },
      { title: '技术选型', body: '核对 `docs/decisions/0001-tech-stack.md`、`pom.xml`、包布局和配置是否一致，记录版本依据与限制。' },
      { title: '工程骨架', body: '检查模块边界和唯一入口，验证构建、以 `local` 启动、健康检查，以及一条最小业务路径。' },
      { title: '协作配置', body: '核对 `AGENTS.md` 指向的规则、项目技能和工具状态。工具清单默认空白，未接入的工具如实记录。' },
      { title: '项目知识', body: '同步 `.memories/` 的八篇文档和索引，让目录、依赖、配置和命令与真实实现一致，并区分设计、实现与验证结果。' },
      { title: '验收交接', body: '更新产品说明与 `.tasks/initialization.md`，逐项列出需求、决策、实现和证据；必需项未通过时保持进行中或受阻。' },
    ],
    resumeTitle: '目标目录已有项目？走续建流程',
    resumeBody: '不要清空重来。技能会先读取现有约定和初始化进度，再按缺口补齐：',
    resumePoints: [
      '已有骨架按缺口续建。需要对照时，在独立空目录生成同坐标样本，再逐项合并缺失文件。',
      '只对已有文件做任务要求的局部修改，保留用户工作与版本历史。',
      '缺少服务或凭据时保留「未验证」状态，不把静态核对说成运行通过。',
    ],
  },
  stack: {
    title: '内置的依赖与配置',
    lead: '技能保留完整的依赖组合和配置键，避免每次起项目都重新选型。版本集中在根 POM 的 `<properties>` 中。',
    groups: [
      { name: 'Web 与基础', note: '接口、校验、切面、监控与文档', items: [{ name: 'spring-boot-starter-web' }, { name: 'validation' }, { name: 'aop' }, { name: 'actuator' }, { name: 'springdoc-openapi', version: '2.8.9' }] },
      { name: '数据与缓存', note: 'MySQL、ORM、连接池与缓存', items: [{ name: 'mysql-connector-j' }, { name: 'mybatis-plus', version: '3.5.12' }, { name: 'druid', version: '1.2.27' }, { name: 'redis + lettuce pool' }, { name: 'spring cache' }] },
      { name: '认证与消息', note: '会话认证与消息队列', items: [{ name: 'sa-token', version: '1.44.0' }, { name: 'sa-token-redis-template' }, { name: 'rocketmq-spring-boot-starter', version: '2.3.4' }] },
      { name: '搜索与存储', note: '全文搜索与对象存储', items: [{ name: 'elasticsearch-java', version: '8.18.3' }, { name: 'minio', version: '8.5.17' }] },
      { name: '工具与映射', note: '样板代码削减与对象映射', items: [{ name: 'lombok' }, { name: 'mapstruct', version: '1.6.3' }, { name: 'hutool', version: '5.8.39' }] },
      { name: '测试', note: 'Spring Boot 测试支持', items: [{ name: 'spring-boot-starter-test' }] },
    ],
    profilesTitle: '环境配置',
    profileColumns: { profile: '配置', label: '用途', desc: '说明' },
    profiles: [
      { profile: 'local', label: '本地自检', desc: '只绑定 127.0.0.1，使用内存缓存，排除数据库、消息队列、Elasticsearch 与 Druid 自动配置；无需外部服务即可启动并访问健康端点。' },
      { profile: 'dev', label: '开发环境', desc: '在受控开发环境中启用 SQL、会话日志与健康详情，方便联调。' },
      { profile: '（默认）', label: '完整环境', desc: '通过环境变量注入数据库、Redis、RocketMQ、Elasticsearch 与 MinIO 的地址和凭据；仓库中的默认值仅适用于本机开发。' },
    ],
    envTitle: '完整环境需要的凭据变量',
    envNote: '凭据只通过进程环境变量注入，不写入代码、文档或日志。服务地址同样可以用 `DB_URL`、`REDIS_HOST`、`ROCKETMQ_NAME_SERVER`、`ES_URL`、`MINIO_ENDPOINT` 等变量覆盖。',
    envColumns: { name: '环境变量', service: '对应服务' },
    env: [
      { name: 'DB_USERNAME · DB_PASSWORD', service: 'MySQL' },
      { name: 'ES_USERNAME · ES_PASSWORD', service: 'Elasticsearch' },
      { name: 'MINIO_ACCESS_KEY · MINIO_SECRET_KEY', service: 'MinIO' },
      { name: 'REDIS_PASSWORD', service: 'Redis（按认证设置选填）' },
    ],
  },
  verify: {
    title: '验收与验证',
    lead: '正常验收时，在生成项目根目录按其 `README.md` 执行以下步骤。先确认 `mvn -v` 使用的是你选择的 JDK。',
    commands: [
      { label: '1 · 构建并运行测试', code: 'mvn -B verify' },
      { label: '2 · 以 local 配置启动', code: 'java -jar target/order-hub-1.0.0.jar --spring.profiles.active=local' },
      { label: '3 · 另开终端检查健康状态', code: 'curl -fsS http://127.0.0.1:8080/actuator/health' },
    ],
    checks: [
      { title: '结构核对', body: '只有根 `pom.xml`；公共类在 `src/main/java/<根包路径>/common/`；业务包与公共包在同一源码树；`target/` 只产出一个可执行 JAR。' },
      { title: '健康检查', body: '`GET /actuator/health` 返回 HTTP 200 且 `status` 为 `UP`。端口被占用时可使用 `--server.port=0` 并读取实际监听端口。' },
      { title: '边界说明', body: '`local` 只用于无中间件的启动自检。数据库、Redis 会话、消息、搜索与文件上传的真实联调要另行记录；缺少服务或凭据时保留未验证状态。' },
      { title: '记录证据', body: '把命令、对应需求、实际结果与剩余问题写入 `.tasks/initialization.md`，再向用户说明项目位置、模块、启动方式与验证边界。' },
    ],
    resultTitle: '健康检查预期响应（节选）',
    resultCode: `{
  "status": "UP"
}`,
    resultNote: 'Windows PowerShell 中可使用 `curl.exe`。验证结束后只停止本次启动的进程。',
  },
  faq: {
    title: '常见问题',
    lead: '关于这个技能的边界与使用方式，先看这里。',
    items: [
      { q: '这是 Maven 多模块工程吗？', a: '不是。名字里的「多模块」指按业务域划分的 Java 包模块，整个项目只有一个 `pom.xml`、一个启动类和一个可执行 JAR。需要独立构建与发布的 Maven 子模块时，这个技能不适合。' },
      { q: '只能新建项目吗？', a: '也可以续建。目标目录非空时，技能会先读取现有约定与初始化进度，按缺口补齐；已有文件只做局部修改。直接运行生成器时，非空目录会报错，这是有意的保护。' },
      { q: '支持哪些 Java 版本？', a: '生成器提供 `--java 17` 和 `--java 21` 两个选项，默认 17；Spring Boot 版本固定为 3.5.4。' },
      { q: '运行生成器需要联网吗？', a: '不需要。生成器只依赖 Python 3.9+ 标准库，模板随技能一起分发。首次执行 `mvn` 构建时需要从 Maven 仓库解析依赖。' },
      { q: '我需要先安装哪些工具？', a: '生成阶段只需要 Python 3.9+；构建和启动阶段需要对应版本的 JDK 与 Maven 3.9.x。`local` 配置不要求本地运行 MySQL、Redis、RocketMQ、Elasticsearch 或 MinIO。' },
      { q: '项目里的 AI 协作文件是必须的吗？', a: '它们是技能的一部分：`AGENTS.md` 是协作入口，`.memories/` 记录八项项目知识，`.tasks/` 保存初始化证据，`docs/` 保存需求和技术决策。不想要时可以移除，但续建与验收流程会失去依据。' },
    ],
  },
  download: {
    title: '下载并开始使用',
    lead: '整个技能只有一个 ZIP：说明、生成器脚本、48 个项目模板和 Codex 入口配置都在里面，不需要再拉取其他仓库。',
    zipNote: '含完整技能文件 · 解压即用',
    contentsTitle: '技能包里有什么',
    contents: [
      { path: 'SKILL.md', role: '技能主说明：触发条件、输入约定、生成与续建流程、模块边界和验收步骤' },
      { path: 'scripts/create_project.py', role: '零依赖 Python 生成器：校验参数、渲染模板、支持 --dry-run' },
      { path: 'assets/project/', role: '48 个项目模板：POM、Java 包、配置、协作规则、知识库与文档' },
      { path: 'agents/openai.yaml', role: 'Codex 界面配置：展示名称、简介与默认调用提示' },
    ],
    closingTitle: '准备好了吗？',
    closingBody: '下载技能包，然后对你的 AI 助手说：用 `$springboot-monolith` 创建一个项目。',
  },
};
