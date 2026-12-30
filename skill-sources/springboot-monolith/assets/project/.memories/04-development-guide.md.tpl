# 04 开发指南

使用 JDK @@JAVA@@ 和 Maven 3.9.x。以下步骤均从项目根目录执行。先用 `mvn -v` 确认 Maven 实际使用的 JDK。首次构建需要能解析依赖。

| 步骤 | 命令 | 预期结果 |
| --- | --- | --- |
| 构建并执行测试 | `mvn -B verify` | 测试通过，生成 `target/@@NAME@@-1.0.0.jar` |
| 本地启动 | `java -jar target/@@NAME@@-1.0.0.jar --spring.profiles.active=local` | 无需启动外部服务，应用监听默认端口 8080 |
| 在另一终端验证 | `curl -fsS http://127.0.0.1:8080/actuator/health` | HTTP 200，`status` 为 `UP` |

Windows PowerShell 中可使用 `curl.exe`。验证后在启动终端按 `Ctrl+C` 停止应用。

构建失败时先定位首条报错，核对 Java 版本和依赖解析。启动失败时核对端口、激活的配置和[环境变量](06-config-and-datasource.md)。记录实际结果时使用[初始化任务](../.tasks/initialization.md)或对应任务文件。
