package com.hmdp.controller;

import com.hmdp.dto.Result;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public Result home() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("name", "hm-dianping");
        data.put("status", "running");
        data.put("shopTypeApi", "/shop-type/list");
        data.put("note", "This project exposes backend APIs only.");
        return Result.ok(data);
    }
}
