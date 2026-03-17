package org.web3_ecommerce.authservice.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.web3_ecommerce.authservice.dto.JwtAuthenticationResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.entity.Role;
import org.web3_ecommerce.authservice.entity.Token;
import org.web3_ecommerce.authservice.entity.TokenType;
import org.web3_ecommerce.authservice.entity.User;
import org.web3_ecommerce.authservice.repo.TokenRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserService userService;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final TokenRepository tokenRepository;

    public JwtAuthenticationResponse signUp(SignUpRequest request) {
        var user = User.builder()
                .name(request.getName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.ROLE_USER)
                .build();

        userService.create(user);

        var jwt = jwtService.generateToken(user);
        revokeAllUserTokens(user.getId());
        saveUserToken(user, jwt);

        return new JwtAuthenticationResponse(jwt);
    }

    public JwtAuthenticationResponse signIn(SignInRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        var user = (User) userService
                .userDetailsService()
                .loadUserByUsername(request.getEmail());

        var jwt = jwtService.generateToken(user);

        revokeAllUserTokens(user.getId());
        saveUserToken(user, jwt);

        return new JwtAuthenticationResponse(jwt);
    }

    private void saveUserToken(User user, String jwtToken) {
        var token = Token.builder()
                .user(user)
                .token(jwtToken)
                .tokenType(TokenType.BEARER)
                .revoked(false)
                .build();

        tokenRepository.save(token);
    }

    private void revokeAllUserTokens(Long userId) {
        List<Token> validUserTokens = tokenRepository.findByUserIdAndRevokedFalse(userId);

        if (validUserTokens.isEmpty()) {
            return;
        }

        validUserTokens.forEach(token -> token.setRevoked(true));
        tokenRepository.saveAll(validUserTokens);
    }
}