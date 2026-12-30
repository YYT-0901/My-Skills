---
name: springboot-monolith
description: 创建、初始化或续建 Spring Boot 单体多模块项目。使用单个 pom.xml 和标准 src/main/java 源码树，在应用根包下建立 common 公共包及按业务域划分的模块。适用于生成 SpringBoot 后端脚手架、采用 YYT-0901 初始依赖与中文 AI 协作骨架。默认 Spring Boot 3.5.4 和 Java 17，可选 Java 21。
---

# Spring Boot 单体多模块工程

生成一个标准 Spring Boot 工程。整个项目只用一个 `pom.xml`、一个启动类和一个可执行 JAR。模块边界由 Java 包划分。使用随技能分发的[生成器](scripts/create_project.py)和[项目模板](assets/project/)，生成项目无需联网获取模板。首次构建可能需要从 Maven 仓库解析依赖。

以根包 `com.example.orderhub` 和业务域 `user,order` 为例，目录如下。

```text
order-hub/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/example/orderhub/
│   │   │   ├── Application.java
│   │   │   ├── common/
│   │   │   ├── web/
│   │   │   ├── infrastructure/
│   │   │   └── modules/
│   │   │       ├── user/
│   │   │       │   ├── controller/
│   │   │       │   ├── service/
│   │   │       │   ├── mapper/
│   │   │       │   ├── entity/
│   │   │       │   └── dto/
│   │   │       └── order/
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       └── application-local.yml
│   └── test/java/com/example/orderhub/ApplicationTests.java
├── .agents/
├── .memories/
├── .tasks/
├── docs/
├── AGENTS.md
└── README.md
```

## 确定输入

1. 先读取目标目录的现有约定、需求、构建文件和初始化进度，检查隐藏文件。用户已指定的名称、坐标、包名、版本与业务边界优先。若目标位置无法确定或有关键冲突，先确认受影响的部分。
2. 项目标识和模块名使用小写字母、数字和连字符，以字母开头。业务包会去除连字符，例如 `user-center` 对应 `modules/usercenter/`。仅要求基础骨架且没有业务说明时使用默认的 `system`，不虚构业务接口、表或权限。
3. 默认组织标识为 `com.example`，根包名为组织标识加去掉连字符的项目标识，例如 `com.example.orderhub`。可用 `--package` 单独指定。未指定 Java 版本时采用文章 POM 中的 17。

## 生成与续建

将示例中的技能目录、目标目录和坐标替换为实际值。使用 Python 3.9 或更新版本，脚本只依赖标准库。项目根目录是第一个位置参数，生成器不会再嵌套一层同名目录。

```shell
python "<技能目录>/scripts/create_project.py" "./order-hub" --name order-hub --group com.example --package com.example.orderhub --java 21 --modules user,order
```

- 新目录或空目录直接生成。追加 `--dry-run` 仅预览路径。脚本不会下载依赖、创建 Git 仓库或配置外部服务。
- 非空目录先看 `AGENTS.md`、`.memories/README.md`、`.tasks/initialization.md` 和现有 POM。已有骨架按缺口续建。需要对照时，在独立空目录生成同坐标样本，逐项合并缺失文件。已有文件只做任务要求的局部修改，保留用户工作与版本历史。
- 生成后遵循项目内 `docs/bootstrap.md` 的六阶段流程。将原始需求和验收编号记入 `docs/requirements/`，技术决定写入 `docs/decisions/0001-tech-stack.md`。有业务需求时补一条可验证的最小业务路径。核对 `.agents/` 中的规则、项目技能与工具状态，同步 `.memories/` 的八篇知识和索引、产品说明及初始化记录。

## 模块边界

所有 Java 包均从 `src/main/java/<根包路径>/` 开始。启动类放在根包，以便扫描所有子包。

| 子包 | 职责 |
| --- | --- |
| `common/` | 统一返回体、错误码和业务异常，保持与具体业务无关 |
| `web/` | 统一处理 HTTP 异常与响应映射 |
| `infrastructure/` | 数据访问配置、Redis、对象存储等技术适配 |
| `modules/<业务包>/` | 每个业务域拥有自己的控制器、服务、数据访问接口、实体和传输对象 |

新增业务域时，在 `modules/` 下按现有业务包结构扩展。业务包间通过公开服务契约协作，避免循环依赖或直接调用其他模块的 Mapper。需要 XML 映射时，放在 `src/main/resources/mapper/<业务包>/`。测试包与源码包对应。不要创建子 POM、根目录下的业务子工程或额外的启动类。

## 配置依据

- [依赖与配置原文](https://dev.to/yyt0901/common-dependency-configuration-for-spring-boot-354-java-1721-1li7)的版本由[根 POM 模板](assets/project/pom.xml.tpl)集中管理。保留完整依赖组合。Elasticsearch 两个客户端共用版本，连接交给 Spring Boot 管理。另补齐 Lettuce 连接池及 Lombok 与 MapStruct 协作所需的注解处理器。
- [应用配置](assets/project/src/main/resources/application.yml.tpl)保留完整环境的配置键。凭据通过环境变量注入，变量清单见生成项目的 `.memories/06-config-and-datasource.md`。仅在受控开发环境用 `dev` 开启 SQL、会话日志与健康详情。部署前按实际环境限制管理和接口文档端点的访问。
- [协作骨架固定版本](https://github.com/YYT-0901/Project-Structure-Template-4-AI-Era/tree/d53a9c80d05296551b46ae6270e7c4d05af82e0f)的 26 个文件均已适配。生成器会去掉 `.tpl` 后缀，保留隐藏目录和项目级技能。工具清单默认空白，不能据此宣称已连接。

## 验收与交付

按用户要求确定验收范围。若明确只生成文件、跳过构建或启动，静态核对 POM、包路径、业务模块、隐藏目录和文档链接，并注明跳过的步骤。正常验收时，在生成项目根目录按其 `README.md` 执行。下例沿用上面的项目标识。

```shell
mvn -v
mvn -B verify
java -jar target/order-hub-1.0.0.jar --spring.profiles.active=local
```

1. 核对 Maven 使用的 JDK。确认只有根 `pom.xml`，公共类位于 `src/main/java/<根包路径>/common/`，各业务包与公共包处于同一棵源码树，`target/` 生成一个可执行 JAR。
2. 应用启动后请求 `GET http://127.0.0.1:8080/actuator/health`，预期 HTTP 200 且 `status` 为 `UP`。端口被占用时用 `--server.port=0` 并读取实际监听端口。验证结束只停止本次启动的进程。
3. `local` 用于无中间件的启动自检。数据库、Redis 会话、消息、搜索及文件上传的真实联调另行记录。缺少服务或凭据时保留未验证状态。
4. 将命令、对应需求、实际证据与剩余问题写入 `.tasks/initialization.md`。向用户简述项目位置、模块、启动方式及验证边界。
