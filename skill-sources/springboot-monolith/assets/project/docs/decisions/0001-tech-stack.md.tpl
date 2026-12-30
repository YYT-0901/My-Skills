# 0001 技术栈与代码组织

状态为已选定，运行证据见[初始化记录](../../.tasks/initialization.md)。决定依据为[工程需求](../requirements/project.md)与[来源清单](../requirements/README.md)。

## 决定

- 采用 Java @@JAVA@@、Spring Boot 3.5.4 和 Maven 3.9.x。工程组标识 `@@GROUP@@`，基础包 `@@PACKAGE@@`，版本 `1.0.0`。
- 全工程使用一份 [pom.xml](../../pom.xml)，统一管理依赖、插件及版本，产物为 `target/@@NAME@@-1.0.0.jar`。
- 在 `src/main/java/@@PACKAGE_PATH@@/` 中以 Java 包划分职责。`common`、`web` 和 `infrastructure` 提供共享能力，业务代码放入 @@DOMAIN_PATHS@@。具体边界见[架构说明](../../.memories/02-architecture.md)。
- 保留[原文](https://dev.to/yyt0901/common-dependency-configuration-for-spring-boot-354-java-1721-1li7)的依赖和配置基线。敏感值由环境注入，并提供显式的 `local` 模式，详见[配置说明](../../.memories/06-config-and-datasource.md)。

## 取舍

按业务域划分 Java 包，便于在一个工程中开发、测试和部署。Maven 不会自动限制同一工程内的跨包引用。通过包级可见性、公开服务契约和代码审查维护边界。

本地验收只覆盖工程启动。完整环境的资源、权限和集成路径需要独立验证。
