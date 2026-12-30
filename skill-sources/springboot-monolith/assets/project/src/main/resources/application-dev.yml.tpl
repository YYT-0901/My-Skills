# 仅限受控开发环境，避免在生产环境输出 SQL、会话日志和健康详情。
mybatis-plus:
  configuration:
    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
sa-token:
  is-log: true
management:
  endpoint:
    health:
      show-details: always
