# 只验证模块装配与 HTTP 入口。Redis 模板可注入，实际读写仍需要 Redis。
server:
  address: 127.0.0.1
spring:
  autoconfigure:
    exclude:
      - org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration
      - com.alibaba.druid.spring.boot3.autoconfigure.DruidDataSourceAutoConfigure
      - org.apache.rocketmq.spring.autoconfigure.RocketMQAutoConfiguration
      - org.springframework.boot.autoconfigure.elasticsearch.ElasticsearchRestClientAutoConfiguration
      - org.springframework.boot.autoconfigure.elasticsearch.ElasticsearchClientAutoConfiguration
  cache:
    type: simple
management:
  health:
    redis:
      enabled: false
    elasticsearch:
      enabled: false
