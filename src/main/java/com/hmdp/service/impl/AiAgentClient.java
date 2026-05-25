package com.hmdp.service.impl;

import com.hmdp.dto.Result;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.annotation.Resource;
import java.util.Map;

@Slf4j
@Service
public class AiAgentClient {

    private static final String FALLBACK_MESSAGE = "AI服务暂时不可用";

    @Resource(name = "aiAgentRestTemplate")
    private RestTemplate restTemplate;

    @Value("${hm-dianping.ai.agent-url}")
    private String agentUrl;

    public Result search(Map<String, Object> request) {
        return post("/search", request);
    }

    public Result shopSummary(Long shopId) {
        return get("/shop-summary/" + shopId);
    }

    public Result blogDraft(Map<String, Object> request) {
        return post("/blog-draft", request);
    }

    private Result post(String path, Map<String, Object> request) {
        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                    agentUrl + path,
                    HttpMethod.POST,
                    new HttpEntity<>(request),
                    Map.class
            );
            return unwrap(response.getBody());
        } catch (Exception e) {
            log.warn("AI agent POST {} failed: {}", path, e.toString());
            return Result.fail(FALLBACK_MESSAGE);
        }
    }

    private Result get(String path) {
        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                    agentUrl + path,
                    HttpMethod.GET,
                    HttpEntity.EMPTY,
                    Map.class
            );
            return unwrap(response.getBody());
        } catch (Exception e) {
            log.warn("AI agent GET {} failed: {}", path, e.toString());
            return Result.fail(FALLBACK_MESSAGE);
        }
    }

    private Result unwrap(Map body) {
        if (body == null) {
            return Result.fail(FALLBACK_MESSAGE);
        }
        Object success = body.get("success");
        if (Boolean.TRUE.equals(success)) {
            return Result.ok(body.get("data"));
        }
        Object message = body.get("message");
        if (message instanceof String && !((String) message).trim().isEmpty()) {
            return Result.fail((String) message);
        }
        return Result.fail(FALLBACK_MESSAGE);
    }
}
