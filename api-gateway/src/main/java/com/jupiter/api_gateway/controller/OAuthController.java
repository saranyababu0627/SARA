package com.jupiter.api_gateway.controller;

import com.jupiter.api_gateway.DTO.LoginRequest;
import com.jupiter.api_gateway.DTO.LoginResponse;
import com.jupiter.api_gateway.utils.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class OAuthController {

    public final JwtUtil jwtUtil;

    public OAuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) throws Exception {
        if("saranya@gmail.com".equals(request.getEmail()) && "abcd".equals(request.getPassword())){
            String token = jwtUtil.getToken(request.getEmail());
            return ResponseEntity.ok(new LoginResponse(token));
        }
        return ResponseEntity.status(401).body("invalid");
    }
}
