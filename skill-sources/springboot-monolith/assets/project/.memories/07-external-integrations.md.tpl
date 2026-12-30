# 07 外部集成

[应用配置](../src/main/resources/application.yml)包含 MySQL、Redis、RocketMQ、Elasticsearch 和 MinIO 的配置。完整环境的[凭据变量](06-config-and-datasource.md)由运行环境提供。

以上服务的实际连通性均待验证。仅在已授权的目标环境中按用途逐项验证，记录服务标识、验证方式、结果和脱敏证据。`local` 模式下的健康检查不能证明外部服务可用。

- MyBatis-Plus 已配置 MySQL 分页。需要 XML 映射时，文件放在 `src/main/resources/mapper/业务包名/`，接口使用 `@Mapper`，避免不同模块资源重名。
- Redis 使用字符串键和 JSON 值。读取指定对象使用 `RedisService.get(key, type)`。对返回自定义对象的 `@Cacheable` 方法，按缓存名称指定对应类型的序列化器，避免反序列化为通用映射。
- Elasticsearch 客户端由 Spring Boot 管理。MinIO 上传使用已配置的桶，应用不会自动创建桶。RocketMQ 的主题、消费者及消息契约根据需求补充。
- Sa-Token 已接入 Redis 存储。登录流程和路由权限仍需根据业务实现。

AI 工具连接另见[工具清单](../.agents/mcp/README.md)。
