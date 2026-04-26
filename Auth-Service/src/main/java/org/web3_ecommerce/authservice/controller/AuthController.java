package org.web3_ecommerce.authservice.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.web3_ecommerce.authservice.dto.JwtAuthenticationResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/sign-up")
    public JwtAuthenticationResponse signUp(@Valid @RequestBody SignUpRequest request) {
        return authService.signUp(request);
    }

    @PostMapping("/sign-in")
    public JwtAuthenticationResponse signIn(@Valid @RequestBody SignInRequest request) {
        return authService.signIn(request);
    }
}