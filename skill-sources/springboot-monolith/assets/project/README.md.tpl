# @@NAME@@

采用 Spring Boot 3.5.4、Java @@JAVA@@ 和 Maven 构建单体应用。项目只有一份 [pom.xml](pom.xml)，所有业务模块随一个可执行 JAR 发布。

[启动类](src/main/java/@@PACKAGE_PATH@@/Application.java) 在 `src/main/java/@@PACKAGE_PATH@@/` 下。同级的 `common/` 存放共享代码，@@DOMAIN_PATHS@@ 分别对应业务模块。业务范围见[需求摘要](docs/requirements/project.md)。

## 本地启动

准备 JDK @@JAVA@@ 和 Maven 3.9.x。首次构建需要能访问依赖仓库。在项目根目录执行以下命令。

```shell
mvn -B verify
java -jar target/@@NAME@@-1.0.0.jar --spring.profiles.active=local
```

应用启动后，另开终端检查健康状态。

```shell
curl -fsS http://127.0.0.1:8080/actuator/health
```

预期返回 HTTP 200，响应中 `status` 为 `UP`。显式选择 `local` 可在没有外部服务时启动。完整环境的准备步骤见[配置与数据源](.memories/06-config-and-datasource.md)。

## 开发入口

- [目录与入口](.memories/03-directory-structure.md)和[技术决策](docs/decisions/0001-tech-stack.md)说明代码位置与模块边界。
- [开发指南](.memories/04-development-guide.md)列出检查方法，[初始化记录](.tasks/initialization.md)保留实际结果。
- 协作时从 [AGENTS.md](AGENTS.md) 和[项目知识索引](.memories/README.md)进入。
