package @@PACKAGE@@.infrastructure.redis;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.Jackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializationContext.SerializationPair;
import org.springframework.data.redis.serializer.RedisSerializer;

@Configuration(proxyBeanMethods = false)
@EnableCaching
public class RedisConfig {

    @Bean
    Jackson2JsonRedisSerializer<Object> redisJsonSerializer(ObjectMapper mapper) {
        // 由调用方指定目标类型，避免根据缓存内容加载任意类。
        return new Jackson2JsonRedisSerializer<>(mapper.copy().deactivateDefaultTyping(), Object.class);
    }

    @Bean
    RedisTemplate<String, Object> redisTemplate(
            RedisConnectionFactory factory, Jackson2JsonRedisSerializer<Object> serializer) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(factory);
        template.setKeySerializer(RedisSerializer.string());
        template.setHashKeySerializer(RedisSerializer.string());
        template.setValueSerializer(serializer);
        template.setHashValueSerializer(serializer);
        return template;
    }

    @Bean
    RedisCacheConfiguration redisCacheConfiguration(Jackson2JsonRedisSerializer<Object> serializer) {
        // 缓存自定义类型时，按缓存名称指定对应类型的序列化器。
        return RedisCacheConfiguration.defaultCacheConfig()
                .serializeValuesWith(SerializationPair.fromSerializer(serializer))
                .disableCachingNullValues();
    }
}
