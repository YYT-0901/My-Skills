import type { SkillCopy } from '../../../tools/skill-types.ts';

export const en: SkillCopy = {
  title: 'Spring Boot Monolith by Domain',
  tagline: 'One POM, one entry point, one JAR — with domain-based packages, curated dependencies, configuration, docs and a verification workflow generated alongside.',
  seoTitle: 'springboot-monolith · Spring Boot Monolith Scaffolding Skill',
  seoDescription:
    'springboot-monolith is a downloadable Agent Skill that creates or extends a Spring Boot 3.5.4 monolith: 48 project templates, a zero-dependency generator, and an AI-ready collaboration scaffold.',
  hero: {
    kicker: 'Backend Scaffolding · Agent Skill',
    primaryCta: 'Download skill',
    secondaryCta: 'See how to use it',
    statLabels: { files: 'Skill files', scripts: 'Generator script', stages: 'Bootstrap stages', java: 'Java versions' },
    packageTitle: 'Inside the package',
    packageCaption: 'One ZIP with every template and script. Unzip and go.',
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
    lead: '`springboot-monolith` is more than a scaffolding script. It turns “how should a maintainable monolith be organized?” into conventions an AI assistant can follow directly.',
    items: [
      {
        tag: 'Generate',
        title: 'A standard project in one sentence',
        body: 'Give the AI a project name, group, root package, Java version and business domains. It runs the bundled `create_project.py`, rendering every template locally with no template repository to fetch.',
      },
      {
        tag: 'Architecture',
        title: 'A monolith with real module boundaries',
        body: 'The project has exactly one `pom.xml`, one entry class and one executable JAR. `common/`, `web/`, `infrastructure/` and `modules/<domain>/` share one source tree, and boundaries are packages rather than sub-projects.',
      },
      {
        tag: 'Dependencies',
        title: 'A curated dependency set',
        body: 'The root POM pre-configures Spring Boot 3.5.4 with MyBatis-Plus, Redis, Sa-Token, RocketMQ, Elasticsearch, MinIO, springdoc, MapStruct, Hutool, Druid and Actuator, with versions managed centrally.',
      },
      {
        tag: 'Extend',
        title: 'Resume existing projects without overwriting them',
        body: 'When the target directory is not empty, the skill reads `AGENTS.md`, `.memories/`, `.tasks/initialization.md` and the existing POM first. It fills gaps with local edits and keeps your code and version history intact.',
      },
      {
        tag: 'Collaboration',
        title: 'Scaffolding built for AI collaboration',
        body: 'Generates `AGENTS.md`, eight project knowledge docs, requirements and decision records, an initialization task log, engineering and verification rules, and a project-level `project-bootstrap` skill.',
      },
      {
        tag: 'Verify',
        title: 'Deliver with evidence',
        body: 'A six-stage process and acceptance checklist: confirm the single POM and entry point, run `mvn -B verify`, start with the `local` profile, check `/actuator/health`, and record results in `.tasks/initialization.md`.',
      },
    ],
    fit: [
      {
        label: 'A good fit',
        use: true,
        items: [
          'Starting a new Spring Boot backend and wanting clear layers and conventions from day one.',
          'Taking over a partial scaffold or a half-finished project setup and filling the gaps with evidence.',
          'Standardizing project conventions across a team or several AI sessions: packages, dependencies, config and delivery records.',
        ],
      },
      {
        label: 'Not a fit',
        use: false,
        items: [
          'Maven multi-module builds where each module is built, versioned or deployed independently. This skill deliberately keeps one POM and one JAR.',
          'Projects that must use Gradle, Quarkus, Micronaut or another non-Spring Boot stack.',
          'Quick requests for a few code snippets without generating the project and collaboration docs.',
        ],
      },
    ],
  },
  quickstart: {
    title: 'Quick start',
    lead: 'Install the skill with [How to use an Agent Skill](../../../en/guide/), then describe the project as you normally would. The examples below use Codex’s `$springboot-monolith` invocation.',
    steps: [
      {
        title: 'Invoke it in the conversation',
        body: 'State the project details directly, or use Codex’s `$springboot-monolith` syntax. The skill confirms the target directory, coordinates, Java version and business boundaries before creating or extending the project.',
        code: 'Use $springboot-monolith to initialize a Spring Boot project:\nname order-hub, root package com.example.orderhub, Java 21,\nwith user and order domains, and verify that it starts.',
        codeLabel: 'Prompt example',
      },
      {
        title: 'Review what was generated',
        body: 'The skill follows the generated `docs/bootstrap.md` through six initialization stages and records each command, result and open item in `.tasks/initialization.md`. You review the output, then start on business code.',
      },
    ],
    prompt: {
      title: 'Want to preview before writing files?',
      body: 'The generator supports `--dry-run`: it lists every path it would create and writes nothing.',
      code: 'python "springboot-monolith/scripts/create_project.py" "./order-hub" --name order-hub --modules user,order --dry-run',
      codeLabel: 'shell · preview only',
    },
  },
  usage: {
    title: 'Command and parameters',
    lead: 'The skill calls a Python generator bundled in the package. You can also run it yourself, or use the builder below to assemble a command. It only needs the Python 3.9+ standard library.',
    builder: {
      title: 'Build your generator command',
      fields: {
        target: { label: 'Target directory', value: './order-hub', hint: 'A new or empty directory; for a non-empty directory, let the AI follow the resume flow' },
        name: { label: 'Project id --name', value: 'order-hub', hint: 'Required; lowercase letters, digits and hyphens, e.g. order-hub' },
        group: { label: 'Group id --group', value: 'com.example', hint: 'Defaults to com.example' },
        package: { label: 'Root package --package', placeholder: 'Derived automatically', hint: 'Leave blank to derive it from the group plus the hyphen-free project id' },
        java: { label: 'Java version --java', hint: 'The generator defaults to 17' },
        modules: { label: 'Domains --modules', value: 'user,order', hint: 'Comma-separated; omit for a bare scaffold, which defaults to system' },
        dryRun: { label: 'Preview only --dry-run', hint: 'List file paths without writing anything' },
      },
      outputLabel: 'Generated command',
      note: 'Arguments are validated before generation. Invalid project ids, Maven coordinates, Java packages or domain names fail fast and leave existing files untouched.',
    },
    paramsTitle: 'Parameter reference',
    columns: { flag: 'Flag', value: 'Value', required: 'Required', desc: 'Notes' },
    params: [
      { flag: 'target', value: 'Directory', required: 'Yes', desc: 'First positional argument. Must be a new or empty directory, and cannot be a symlink or junction.' },
      { flag: '--name', value: 'Project id', required: 'Yes', desc: 'Used as the Maven `artifactId` and application name, e.g. `order-hub`.' },
      { flag: '--group', value: 'Group id', required: 'No', desc: 'Maven `groupId`, defaults to `com.example`.' },
      { flag: '--package', value: 'Root package', required: 'No', desc: 'Defaults to the group plus the hyphen-free name, e.g. `com.example.orderhub`.' },
      { flag: '--java', value: '`17` / `21`', required: 'No', desc: 'Sets `java.version` in the POM. Defaults to `17`.' },
      { flag: '--modules', value: 'Domain list', required: 'No', desc: 'Comma-separated, defaults to `system`. Each domain gets its own `controller`, `service`, `mapper`, `entity` and `dto` packages.' },
      { flag: '--dry-run', value: 'Flag', required: 'No', desc: 'Prints the paths that would be created without creating directories or files.' },
      { flag: '-h, --help', value: 'Flag', required: 'No', desc: 'Shows the generator’s built-in help.' },
    ],
    note: 'The generator does not download dependencies, create a Git repository or configure external services. Maven resolves dependencies on the first build.',
  },
  structure: {
    title: 'What the generated project looks like',
    lead: 'Example: project `order-hub`, root package `com.example.orderhub`, domains `user,order`. The whole project lives in one source tree.',
    treeTitle: 'Directory layout',
    tree: `order-hub/
├── pom.xml                     # the only POM: dependencies and plugins
├── src/
│   ├── main/
│   │   ├── java/com/example/orderhub/
│   │   │   ├── Application.java        # the only entry class
│   │   │   ├── common/                 # result wrapper, error codes, exceptions
│   │   │   ├── web/                    # global exception handling
│   │   │   ├── infrastructure/         # Redis, MinIO, MyBatis-Plus adapters
│   │   │   └── modules/
│   │   │       ├── user/               # controller / service / mapper / entity / dto
│   │   │       └── order/
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       └── application-local.yml
│   └── test/java/com/example/orderhub/ApplicationTests.java
├── .agents/                    # rules, project skills, MCP notes
├── .memories/                  # eight project knowledge docs and an index
├── .tasks/                     # initialization log and task templates
├── docs/                       # requirement sources, decisions, bootstrap guide
├── AGENTS.md                   # collaboration entry point
└── README.md`,
    treeNote: 'Every Java package starts under `src/main/java/<root package path>/`. Adding a domain means adding another package with the same layers under `modules/`; the Maven build does not change.',
    boundaryTitle: 'Package responsibilities and dependency direction',
    modules: [
      { pkg: 'common/', role: 'Shared core', body: 'Result wrapper `Result`, error codes and business exceptions. Only business-agnostic, reusable code belongs here, and it must not depend on business packages.' },
      { pkg: 'web/', role: 'HTTP boundary', body: 'Global exception handling and response mapping that turn business exceptions into a consistent HTTP response shape.' },
      { pkg: 'infrastructure/', role: 'Technical adapters', body: 'Redis configuration and service, MinIO client, MyBatis-Plus configuration and other technical adapters live here.' },
      { pkg: 'modules/<domain>/', role: 'Business modules', body: 'Each domain owns its `controller`, `service`, `mapper`, `entity` and `dto`. Cross-domain calls go through public service contracts, never another module’s mapper.' },
    ],
    rulesTitle: 'Three hard rules',
    rules: [
      '**One POM**: no child POMs, no business sub-projects at the root, no extra entry classes.',
      '**One entry class**: `Application` sits in the root package and scans every sub-package.',
      '**Mirrored tests**: `src/test/java` matches the source package layout; XML mappers, when needed, go under `src/main/resources/mapper/<domain>/`.',
    ],
  },
  workflow: {
    title: 'After generation: the six-stage bootstrap',
    lead: 'Generating files is only the start. The generated `docs/bootstrap.md` defines six stages, and the AI works through them with a progress log instead of claiming everything passed.',
    steps: [
      { title: 'Requirements', body: 'Keep the original requirement source and record IDs, scope and observable acceptance criteria in `docs/requirements/project.md`; note the impact of anything missing.' },
      { title: 'Technology choices', body: 'Check that `docs/decisions/0001-tech-stack.md`, `pom.xml`, package layout and configuration agree, and record version rationale and limits.' },
      { title: 'Project skeleton', body: 'Check module boundaries and the single entry point, then verify the build, startup with `local`, the health check and one minimal business path.' },
      { title: 'Collaboration setup', body: 'Check the rules, project skills and tool status referenced by `AGENTS.md`. The tool list starts empty; record anything not connected as unverified.' },
      { title: 'Project knowledge', body: 'Sync the eight `.memories/` docs and index so paths, dependencies, configuration and commands match reality, separating design, implementation and verified results.' },
      { title: 'Acceptance handoff', body: 'Update the README and `.tasks/initialization.md` with requirements, decisions, implementation and evidence. Required items that fail stay in progress or blocked.' },
    ],
    resumeTitle: 'Target directory already has a project? Resume it',
    resumeBody: 'Do not wipe and restart. The skill reads existing conventions and initialization progress first, then fills the gaps:',
    resumePoints: [
      'Resume from the existing scaffold. When a reference is needed, generate a sample with the same coordinates in a separate empty directory and merge missing files one by one.',
      'Only make local changes to existing files that the task requires, preserving user work and version history.',
      'When services or credentials are missing, leave items “unverified” instead of presenting a static check as a passing run.',
    ],
  },
  stack: {
    title: 'Bundled dependencies and configuration',
    lead: 'The skill keeps a complete dependency set and configuration keys so you do not re-select a stack for every project. Versions are centralized in the root POM’s `<properties>`.',
    groups: [
      { name: 'Web & core', note: 'APIs, validation, AOP, monitoring, docs', items: [{ name: 'spring-boot-starter-web' }, { name: 'validation' }, { name: 'aop' }, { name: 'actuator' }, { name: 'springdoc-openapi', version: '2.8.9' }] },
      { name: 'Data & cache', note: 'MySQL, ORM, connection pool, cache', items: [{ name: 'mysql-connector-j' }, { name: 'mybatis-plus', version: '3.5.12' }, { name: 'druid', version: '1.2.27' }, { name: 'redis + lettuce pool' }, { name: 'spring cache' }] },
      { name: 'Auth & messaging', note: 'Session auth and message queue', items: [{ name: 'sa-token', version: '1.44.0' }, { name: 'sa-token-redis-template' }, { name: 'rocketmq-spring-boot-starter', version: '2.3.4' }] },
      { name: 'Search & storage', note: 'Full-text search and object storage', items: [{ name: 'elasticsearch-java', version: '8.18.3' }, { name: 'minio', version: '8.5.17' }] },
      { name: 'Utilities & mapping', note: 'Less boilerplate and object mapping', items: [{ name: 'lombok' }, { name: 'mapstruct', version: '1.6.3' }, { name: 'hutool', version: '5.8.39' }] },
      { name: 'Testing', note: 'Spring Boot test support', items: [{ name: 'spring-boot-starter-test' }] },
    ],
    profilesTitle: 'Profiles',
    profileColumns: { profile: 'Profile', label: 'Purpose', desc: 'What it does' },
    profiles: [
      { profile: 'local', label: 'Local self-check', desc: 'Binds to 127.0.0.1 only, uses an in-memory cache, and excludes database, messaging, Elasticsearch and Druid auto-configuration. Starts and serves the health endpoint without external services.' },
      { profile: 'dev', label: 'Development', desc: 'Enables SQL, session logs and health details in controlled development environments for easier integration work.' },
      { profile: '(default)', label: 'Full environment', desc: 'Reads service addresses and credentials for MySQL, Redis, RocketMQ, Elasticsearch and MinIO from environment variables. Defaults in the repository are for local development only.' },
    ],
    envTitle: 'Credential variables for the full environment',
    envNote: 'Credentials are injected only through process environment variables, never written to code, docs or logs. Service addresses can also be overridden with `DB_URL`, `REDIS_HOST`, `ROCKETMQ_NAME_SERVER`, `ES_URL`, `MINIO_ENDPOINT` and similar variables.',
    envColumns: { name: 'Variable', service: 'Service' },
    env: [
      { name: 'DB_USERNAME · DB_PASSWORD', service: 'MySQL' },
      { name: 'ES_USERNAME · ES_PASSWORD', service: 'Elasticsearch' },
      { name: 'MINIO_ACCESS_KEY · MINIO_SECRET_KEY', service: 'MinIO' },
      { name: 'REDIS_PASSWORD', service: 'Redis (optional, depending on auth)' },
    ],
  },
  verify: {
    title: 'Acceptance and verification',
    lead: 'For a normal acceptance run, execute these commands from the generated project root as described in its `README.md`. First check that `mvn -v` reports the JDK you chose.',
    commands: [
      { label: '1 · Build and run tests', code: 'mvn -B verify' },
      { label: '2 · Start with the local profile', code: 'java -jar target/order-hub-1.0.0.jar --spring.profiles.active=local' },
      { label: '3 · Check health from another terminal', code: 'curl -fsS http://127.0.0.1:8080/actuator/health' },
    ],
    checks: [
      { title: 'Structure', body: 'Only a root `pom.xml`; shared classes under `src/main/java/<root package path>/common/`; business and shared packages in one source tree; `target/` contains one executable JAR.' },
      { title: 'Health endpoint', body: '`GET /actuator/health` returns HTTP 200 with `status` set to `UP`. If the port is in use, pass `--server.port=0` and read the actual listening port.' },
      { title: 'Boundaries', body: '`local` is only a no-middleware startup check. Real integration with the database, Redis sessions, messaging, search and file uploads must be recorded separately; missing services or credentials stay unverified.' },
      { title: 'Evidence', body: 'Write commands, related requirements, actual results and open issues into `.tasks/initialization.md`, then tell the user where the project is, which modules exist, how to start it and what was verified.' },
    ],
    resultTitle: 'Expected health response (excerpt)',
    resultCode: `{
  "status": "UP"
}`,
    resultNote: 'On Windows PowerShell use `curl.exe`. Stop only the process you started for this verification.',
  },
  faq: {
    title: 'FAQ',
    lead: 'The boundaries and usage details of this skill, answered up front.',
    items: [
      { q: 'Is this a Maven multi-module project?', a: 'No. “Multi-module” here means Java package modules organized by business domain. The project has one `pom.xml`, one entry class and one executable JAR. If you need Maven sub-modules that build and release independently, this skill is not the right fit.' },
      { q: 'Can it only create new projects?', a: 'It can also resume existing ones. When the target directory is not empty, the skill reads existing conventions and initialization progress and fills gaps with local edits only. Running the generator directly on a non-empty directory fails by design.' },
      { q: 'Which Java versions are supported?', a: 'The generator accepts `--java 17` and `--java 21`, defaulting to 17. The Spring Boot version is fixed at 3.5.4.' },
      { q: 'Does the generator need a network connection?', a: 'No. It uses only the Python 3.9+ standard library, and templates ship with the skill. The first `mvn` build needs access to Maven repositories to resolve dependencies.' },
      { q: 'What do I need installed?', a: 'Python 3.9+ for generation; a matching JDK and Maven 3.9.x for building and running. The `local` profile does not require MySQL, Redis, RocketMQ, Elasticsearch or MinIO to be running locally.' },
      { q: 'Are the generated AI collaboration files mandatory?', a: 'They are part of the skill: `AGENTS.md` is the collaboration entry point, `.memories/` holds eight project knowledge docs, `.tasks/` stores initialization evidence, and `docs/` holds requirements and technical decisions. You can remove them, but the resume and verification workflow would lose its references.' },
    ],
  },
  download: {
    title: 'Download and start building',
    lead: 'The whole skill is one ZIP: the guide, generator script, 48 project templates and the Codex entry config. No other repository to fetch.',
    zipNote: 'Complete skill files · unzip and use',
    contentsTitle: 'What is inside',
    contents: [
      { path: 'SKILL.md', role: 'Main skill guide: triggers, inputs, generation and resume flow, module boundaries and acceptance steps' },
      { path: 'scripts/create_project.py', role: 'Zero-dependency Python generator: validates arguments, renders templates, supports --dry-run' },
      { path: 'assets/project/', role: '48 project templates: POM, Java packages, config, collaboration rules, knowledge base and docs' },
      { path: 'agents/openai.yaml', role: 'Codex UI config: display name, short description and default prompt' },
    ],
    closingTitle: 'Ready to try it?',
    closingBody: 'Download the skill, then tell your AI assistant: use `$springboot-monolith` to create a project.',
  },
};
