# @@NAME@@ 协作入口

先读[项目知识索引](.memories/README.md)，按任务查阅对应条目和 [.tasks/](.tasks/README.md) 中的进度。涉及业务语义时回到[原始需求与来源](docs/requirements/README.md)，涉及模块边界时核对[技术决策](docs/decisions/0001-tech-stack.md)。

| 任务 | 适用说明 |
| --- | --- |
| 编码、配置和架构变更 | [工程变更规范](.agents/rules/engineering.md) |
| 验证、修复和交付 | [验证与交付规范](.agents/rules/verification.md)及[开发指南](.memories/04-development-guide.md) |
| 补齐尚未完成的初始化阶段 | [项目初始化技能](.agents/skills/project-bootstrap/SKILL.md) |
| 接入或使用外部工具 | [工具连接与授权](.agents/mcp/README.md) |

从根目录的 [pom.xml](pom.xml) 构建应用。所有业务模块位于 [启动类](src/main/java/@@PACKAGE_PATH@@/Application.java) 所在根包的 `modules/` 下。变更前确认目标、范围和验收方式，保留已有实现与未提交工作。外部写入、部署和工具安装均以当前授权为限，不把凭据写入代码、文档或日志。

重要变更后同步受影响的项目知识。长期决策保存在 `docs/decisions/`，执行证据和未解决问题归入 `.tasks/`。
