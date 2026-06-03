package com.filesharing.backend.controller;  // <-- use YOUR package here

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class QuickTestController {

    @GetMapping("/files")
    public Map<String, String> smoke() {
        return Map.of("ok","files endpoint reachable");
    }
}
