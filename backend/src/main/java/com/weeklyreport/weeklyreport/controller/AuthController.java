package com.weeklyreport.weeklyreport.controller;

import com.weeklyreport.weeklyreport.dto.request.LoginRequest;
import com.weeklyreport.weeklyreport.dto.request.RegisterRequest;
import com.weeklyreport.weeklyreport.dto.response.AuthResponse;
import com.weeklyreport.weeklyreport.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody @Valid RegisterRequest request){
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody @Valid LoginRequest request){
        return ResponseEntity.ok(authService.login(request));
    }

}
