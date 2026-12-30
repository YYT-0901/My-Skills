# 06 配置与数据源

[application.yml](../src/main/resources/application.yml) 是基础配置入口。环境差异见 `src/main/resources/` 中相应的配置文件。

- 显式选择 `local` 便可按[开发指南](04-development-guide.md)在没有外部服务时启动，具体范围见[本地配置](../src/main/resources/application-local.yml)。
- `local` 使用内存缓存，跳过数据库、消息队列、搜索和对象存储的装配。Redis 模板仍可注入，直接读写或使用 Sa-Token 的 Redis 会话时仍需 Redis。
- 完整环境需核对服务地址、数据库和访问权限。选择 `dev` 启用开发诊断日志，避免将敏感信息带入日志。

| 服务 | 完整环境所需凭据变量 |
| --- | --- |
| MySQL | `DB_USERNAME`、`DB_PASSWORD` |
| Elasticsearch | `ES_USERNAME`、`ES_PASSWORD` |
| MinIO | `MINIO_ACCESS_KEY`、`MINIO_SECRET_KEY` |
| Redis | `REDIS_PASSWORD`，按认证设置选填 |

通过进程环境注入凭据。仓库只记录变量名，连接状态和实际验证结果分别写入[集成记录](07-external-integrations.md)和对应任务。

服务地址通过 `DB_URL`、`REDIS_HOST`、`REDIS_PORT`、`REDIS_DATABASE`、`ROCKETMQ_NAME_SERVER`、`ES_URL`、`MINIO_ENDPOINT` 和 `MINIO_BUCKET` 覆盖。默认值只适用于本机开发。部署前核对数据库传输加密、接口文档及管理端点的访问控制。

配置好完整环境后，使用 `java -jar target/@@NAME@@-1.0.0.jar` 启动。接口说明位于 `/swagger-ui.html`，接口定义位于 `/v3/api-docs`。
