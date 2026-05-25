package com.hmdp.controller;

import com.hmdp.dto.Result;
import com.hmdp.service.impl.AiAgentClient;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.Map;

@RestController
@RequestMapping("/ai")
public class AiController {

    @Resource
    private AiAgentClient aiAgentClient;

    @PostMapping("/search")
    public Result search(@RequestBody Map<String, Object> request) {
        return aiAgentClient.search(request);
    }

    @GetMapping("/shop-summary/{shopId}")
    public Result shopSummary(@PathVariable("shopId") Long shopId) {
        return aiAgentClient.shopSummary(shopId);
    }

    @PostMapping("/blog-draft")
    public Result blogDraft(@RequestBody Map<String, Object> request) {
        return aiAgentClient.blogDraft(request);
    }
}
