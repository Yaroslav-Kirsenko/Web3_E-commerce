package org.web3_ecommerce.authservice.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;
import org.web3_ecommerce.authservice.entity.Role;
import org.web3_ecommerce.authservice.entity.User;
import org.web3_ecommerce.authservice.service.JwtService;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class JwtServiceTest {

    private JwtService jwtService;

    private User testUser;

    // Base64-encoded 256-bit ключ для тестов
    private static final String TEST_KEY =
            "dGVzdC1zZWNyZXQta2V5LXRlc3Qtc2VjcmV0LWtleS10ZXN0LXNlY3JldC1rZXk=";

    @BeforeEach
    void setUp() {
        jwtService = new JwtService();
        ReflectionTestUtils.setField(jwtService, "jwtSigningKey", TEST_KEY);

        testUser = User.builder()
                .id(1L)
                .name("John")
                .lastName("Doe")
                .email("john@example.com")
                .password("encoded_password")
                .role(Role.ROLE_USER)
                .build();
    }

    // generateToken() — возвращает непустой токен
    @Test
    void generateToken_ShouldReturnNonEmptyToken() {
        String token = jwtService.generateToken(testUser);

        assertNotNull(token);
        assertFalse(token.isEmpty());
    }

    // extractUserName() — извлекает email из токена
    @Test
    void extractUserName_ShouldReturnEmail() {
        String token = jwtService.generateToken(testUser);

        String username = jwtService.extractUserName(token);

        assertEquals(testUser.getEmail(), username);
    }

    // isTokenValid() — валидный токен
    @Test
    void isTokenValid_WithValidToken_ShouldReturnTrue() {
        String token = jwtService.generateToken(testUser);

        boolean isValid = jwtService.isTokenValid(token, testUser);

        assertTrue(isValid);
    }

    // isTokenValid() — чужой токен
    @Test
    void isTokenValid_WithWrongUser_ShouldReturnFalse() {
        User anotherUser = User.builder()
                .id(2L)
                .name("Jane")
                .lastName("Smith")
                .email("jane@example.com")
                .password("pass")
                .role(Role.ROLE_USER)
                .build();

        String token = jwtService.generateToken(testUser);

        boolean isValid = jwtService.isTokenValid(token, anotherUser);

        assertFalse(isValid);
    }

    // extractAllClaims() — содержит кастомные поля
    @Test
    void extractAllClaims_ShouldContainCustomFields() {
        String token = jwtService.generateToken(testUser);

        var claims = jwtService.extractAllClaims(token);

        assertEquals(testUser.getId(), ((Number) claims.get("id")).longValue());
        assertEquals(testUser.getName(), claims.get("name"));
        assertEquals(testUser.getLastName(), claims.get("lastName"));
        assertEquals(testUser.getEmail(), claims.get("email"));
    }
}