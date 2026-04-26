package org.web3_ecommerce.authservice.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.web3_ecommerce.authservice.dto.JwtAuthenticationResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.entity.Role;
import org.web3_ecommerce.authservice.entity.User;
import org.web3_ecommerce.authservice.repo.TokenRepository;

import java.io.IOException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserService userService;

    @Mock
    private JwtService jwtService;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock  // ← ДОБАВИТЬ ЭТО
    private TokenRepository tokenRepository;

    @InjectMocks
    private AuthService authService;

    private User user;
    private SignUpRequest signUpRequest;
    private SignInRequest signInRequest;

    @BeforeEach
    void setUp() throws IOException {
        ObjectMapper mapper = new ObjectMapper();

        // Читаем данные из JSON файла
        var resource = new ClassPathResource("data/user.json");
        var userData = mapper.readTree(resource.getInputStream());

        // Строим User из JSON
        user = User.builder()
                .id(userData.get("id").asLong())
                .name(userData.get("name").asText())
                .lastName(userData.get("lastName").asText())
                .email(userData.get("email").asText())
                .password("encoded_password")
                .role(Role.valueOf(userData.get("role").asText()))
                .build();

        // Строим SignUpRequest из JSON
        signUpRequest = new SignUpRequest();
        signUpRequest.setName(userData.get("name").asText());
        signUpRequest.setLastName(userData.get("lastName").asText());
        signUpRequest.setEmail(userData.get("email").asText());
        signUpRequest.setPassword(userData.get("password").asText());

        // Строим SignInRequest из JSON
        signInRequest = new SignInRequest();
        signInRequest.setEmail(userData.get("email").asText());
        signInRequest.setPassword(userData.get("password").asText());
    }

    @Test
    void signUpShouldCreateUserAndReturnToken() {
        when(passwordEncoder.encode(signUpRequest.getPassword())).thenReturn("encoded_password");
        when(userService.create(any(User.class))).thenReturn(user);
        when(jwtService.generateToken(any(User.class))).thenReturn("mocked_jwt_token");

        JwtAuthenticationResponse response = authService.signUp(signUpRequest);

        assertNotNull(response);
        assertEquals("mocked_jwt_token", response.getToken());
        verify(passwordEncoder).encode(signUpRequest.getPassword());
        verify(userService).create(any(User.class));
        verify(jwtService).generateToken(any(User.class));
    }

    @Test
    void signInShouldAuthenticateAndReturnToken() {
        UserDetailsService uds = mock(UserDetailsService.class);

        when(userService.userDetailsService()).thenReturn(uds);
        when(uds.loadUserByUsername(signInRequest.getEmail())).thenReturn(user);
        when(jwtService.generateToken(user)).thenReturn("mocked_jwt_token");

        JwtAuthenticationResponse response = authService.signIn(signInRequest);

        assertNotNull(response);
        assertEquals("mocked_jwt_token", response.getToken());
        verify(authenticationManager).authenticate(
                any(UsernamePasswordAuthenticationToken.class));
        verify(jwtService).generateToken(user);
    }

    @Test
    void signInWithInvalidCredentialsShouldThrowException() {
        doThrow(new RuntimeException("Bad credentials"))
                .when(authenticationManager)
                .authenticate(any(UsernamePasswordAuthenticationToken.class));

        assertThrows(RuntimeException.class, () -> authService.signIn(signInRequest));
        verify(jwtService, never()).generateToken(any());
    }
}