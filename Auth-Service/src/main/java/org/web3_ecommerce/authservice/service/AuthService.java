package org.web3_ecommerce.authservice.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.web3_ecommerce.authservice.dto.*;
import org.web3_ecommerce.authservice.model.User;
import org.web3_ecommerce.authservice.repo.UserRepository;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository UserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService JwtService;

    public JWTAuthResponse signup(SignUpRequest request) {

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        UserRepository.save(user);

        String token = JwtService.generateToken(user.getEmail());

        return new JWTAuthResponse(token);
    }

    public JWTAuthResponse signin(SignInRequest request) {

        User user = UserRepository.findByEmail(request.getEmail())
                .orElseThrow();

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = JwtService.generateToken(user.getEmail());

        return new JWTAuthResponse(token);
    }
}