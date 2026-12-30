# 工程变更规范

适用于 Java 代码、依赖、配置和架构变更。按[技术决策](../../docs/decisions/0001-tech-stack.md)维护以下边界。

- 在根目录的 [pom.xml](../../pom.xml) 中统一声明依赖和构建插件。所有 Java 源码都从 `src/main/java/@@PACKAGE_PATH@@/` 下的根包开始组织，测试代码在 `src/test/java/@@PACKAGE_PATH@@/` 下保持相同包结构。
- 在 `modules/业务包名/` 下按职责组织 `controller`、`service`、`mapper`、`entity`、`dto`。跨域协作只依赖对方公开的服务契约，避免直接引用其他业务模块的持久化对象和数据访问接口。
- 业务规则归属具体业务模块，通用技术适配放入 `infrastructure`，全局请求异常处理放入 `web`。仅将与具体业务无关、可复用的代码放入 `common`。共享包不得反向依赖业务包。
- 先确认需求和可观察的验收条件，再决定是否新增依赖、配置或模块。涉及外部输入、权限与数据一致性时，明确校验位置和事务边界。

交付前核对改动范围及模块依赖，按[开发指南](../../.memories/04-development-guide.md)验证，重要取舍记入 `docs/decisions/`。
