package com.hmdp.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestTemplate;

@Configuration
public class AiAgentConfig {

    private static final int AI_AGENT_TIMEOUT_MS = 20000;

    @Bean
    public RestTemplate aiAgentRestTemplate() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(AI_AGENT_TIMEOUT_MS);
        factory.setReadTimeout(AI_AGENT_TIMEOUT_MS);
        return new RestTemplate(factory);
    }
}
