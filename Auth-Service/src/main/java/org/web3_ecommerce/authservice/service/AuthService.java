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
        saveOrUpdateUserToken(user, jwt);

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
        saveOrUpdateUserToken(user, jwt);

        return new JwtAuthenticationResponse(jwt);
    }

    private void saveOrUpdateUserToken(User user, String jwtToken) {
        var existingToken = tokenRepository.findByUserIdAndRevokedFalse(user.getId())
                .stream()
                .findFirst();

        if (existingToken.isPresent()) {
            Token token = existingToken.get();
            token.setToken(jwtToken);
            token.setRevoked(false);
            token.setTokenType(TokenType.BEARER);
            tokenRepository.save(token);
            return;
        }

        var token = Token.builder()
                .user(user)
                .token(jwtToken)
                .tokenType(TokenType.BEARER)
                .revoked(false)
                .build();

        tokenRepository.save(token);
    }
}