# 02 架构

[Application.java](../src/main/java/@@PACKAGE_PATH@@/Application.java) 是唯一启动入口。Spring Boot 从根包 `@@PACKAGE@@` 开始扫描组件。所有业务模块共享一个 JVM 和一份[构建配置](../pom.xml)。

以下路径均相对于 `src/main/java/@@PACKAGE_PATH@@/`。

| 包 | 职责 | 依赖约定 |
| --- | --- | --- |
| @@DOMAIN_PATHS@@ | 业务接口、规则、数据访问 | 可使用 `infrastructure` 与 `common`，跨域调用遵循公开契约 |
| `web` | 将异常转换为统一的 HTTP 响应 | 使用 `common` 中的业务异常、错误码和返回体 |
| `infrastructure` | 缓存、对象存储与持久化配置 | 不引用业务包内部实现 |
| `common` | 通用返回体、错误码和业务异常 | 不依赖其他项目包 |

在业务模块内部，`controller` 接收参数并调用 `service`，`service` 负责业务规则和事务边界，`mapper` 负责数据访问。`dto` 和 `entity` 分别承载接口数据与持久化数据。跨域变更时按[工程规范](../.agents/rules/engineering.md)核对调用方向，避免循环依赖。

健康检查只验证本地启动与管理端点，业务流程与集成结果分别见[核心业务](05-core-business.md)和[外部集成](07-external-integrations.md)。
