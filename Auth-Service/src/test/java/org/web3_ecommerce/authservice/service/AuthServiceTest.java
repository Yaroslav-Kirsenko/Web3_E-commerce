package org.web3_ecommerce.authservice.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.web3_ecommerce.authservice.dto.JwtAuthenticationResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.entity.Role;
import org.web3_ecommerce.authservice.entity.User;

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

    @InjectMocks
    private AuthService authService;

    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
                .id(1L)
                .name("John")
                .lastName("Doe")
                .email("john@example.com")
                .password("encoded_password")
                .role(Role.ROLE_USER)
                .build();
    }

    // signUp() — успешная регистрация
    @Test
    void signUp_ShouldCreateUserAndReturnToken() {
        SignUpRequest request = new SignUpRequest();
        request.setName("John");
        request.setLastName("Doe");
        request.setEmail("john@example.com");
        request.setPassword("raw_password");

        when(passwordEncoder.encode("raw_password")).thenReturn("encoded_password");
        when(userService.create(any(User.class))).thenReturn(testUser);
        when(jwtService.generateToken(any(User.class))).thenReturn("mocked_jwt_token");

        JwtAuthenticationResponse response = authService.signUp(request);

        assertNotNull(response);
        assertEquals("mocked_jwt_token", response.getToken());
        verify(passwordEncoder).encode("raw_password");
        verify(userService).create(any(User.class));
        verify(jwtService).generateToken(any(User.class));
    }

    // signIn() — успешная аутентификация
    @Test
    void signIn_ShouldAuthenticateAndReturnToken() {
        SignInRequest request = new SignInRequest();
        request.setEmail("john@example.com");
        request.setPassword("raw_password");

        UserDetailsService uds = mock(UserDetailsService.class);

        when(userService.userDetailsService()).thenReturn(uds);
        when(uds.loadUserByUsername("john@example.com")).thenReturn(testUser);
        when(jwtService.generateToken(testUser)).thenReturn("mocked_jwt_token");

        JwtAuthenticationResponse response = authService.signIn(request);

        assertNotNull(response);
        assertEquals("mocked_jwt_token", response.getToken());
        verify(authenticationManager).authenticate(
                any(UsernamePasswordAuthenticationToken.class));
        verify(jwtService).generateToken(testUser);
    }

    // signIn() — неверные данные
    @Test
    void signIn_WithInvalidCredentials_ShouldThrowException() {
        SignInRequest request = new SignInRequest();
        request.setEmail("john@example.com");
        request.setPassword("wrong_password");

        doThrow(new RuntimeException("Bad credentials"))
                .when(authenticationManager)
                .authenticate(any(UsernamePasswordAuthenticationToken.class));

        assertThrows(RuntimeException.class, () -> authService.signIn(request));
        verify(jwtService, never()).generateToken(any());
    }
}