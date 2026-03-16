package org.web3_ecommerce.authservice.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.web3_ecommerce.authservice.dto.JWTAuthResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.service.AuthService;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public JWTAuthResponse signup(@RequestBody SignUpRequest request) {

        return authService.signup(request);
    }

    @PostMapping("/signin")
    public JWTAuthResponse signin(@RequestBody SignInRequest request) {

        return authService.signin(request);
    }
}