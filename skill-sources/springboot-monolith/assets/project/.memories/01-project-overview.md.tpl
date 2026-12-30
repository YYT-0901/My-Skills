# 01 项目概览

`@@NAME@@` 是一个 Spring Boot 多模块单体工程，使用 JDK @@JAVA@@ 和 Maven 3.9.x。业务模块位于 `src/main/java/@@PACKAGE_PATH@@/` 下的 @@DOMAIN_PATHS@@，统一部署为一个可执行 JAR。

| 能力 | 依据 | 验收 |
| --- | --- | --- |
| 单体构建和启动 | [构建文件](../pom.xml)、[启动类](../src/main/java/@@PACKAGE_PATH@@/Application.java) | [开发指南](04-development-guide.md) |
| 无外部服务的本地启动 | [本地配置](../src/main/resources/application-local.yml) | 健康检查返回 `UP` |
| 完整环境配置 | [应用配置](../src/main/resources/application.yml) | 各项连接分别验证 |

[需求摘要](../docs/requirements/project.md)界定产品范围，[初始化记录](../.tasks/initialization.md)说明各项实际验证状态。
