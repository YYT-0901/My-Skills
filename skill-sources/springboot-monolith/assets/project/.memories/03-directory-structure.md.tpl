# 03 目录与入口

工程从根目录的 [pom.xml](../pom.xml) 构建，应用入口为 `@@PACKAGE@@.Application`。

## 主代码

以下均为 `src/main/java/@@PACKAGE_PATH@@/` 下的相对路径。

| 路径 | 职责 |
| --- | --- |
| [Application.java](../src/main/java/@@PACKAGE_PATH@@/Application.java) | 启动应用，扫描根包及其子包 |
| [common/](../src/main/java/@@PACKAGE_PATH@@/common/Result.java) | 共享返回体、错误码和业务异常 |
| [web/](../src/main/java/@@PACKAGE_PATH@@/web/GlobalExceptionHandler.java) | 全局异常处理 |
| [infrastructure/](../src/main/java/@@PACKAGE_PATH@@/infrastructure/) | `redis`、`minio` 和 `persistence` 等技术适配 |
| @@DOMAIN_PATHS@@ | 按业务域划分的模块，每个模块包含 `controller`、`service`、`mapper`、`entity`、`dto` 包 |

## 资源与测试

- [src/main/resources/](../src/main/resources/application.yml) 存放应用配置。需要 XML 映射时，将文件放入 `src/main/resources/mapper/业务包名/`。
- [src/test/java/@@PACKAGE_PATH@@/](../src/test/java/@@PACKAGE_PATH@@/ApplicationTests.java) 存放应用测试，业务测试沿用被测代码的包结构。

新增业务模块时，在 `src/main/java/@@PACKAGE_PATH@@/modules/` 下创建业务包，补齐所需分层和测试，同步更新[依赖方向](02-architecture.md)和本文。新增业务包无需修改 Maven 构建结构。
