package org.web3_ecommerce.authservice.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.web3_ecommerce.authservice.entity.Role;
import org.web3_ecommerce.authservice.entity.User;
import org.web3_ecommerce.authservice.repo.UserRepository;

import java.io.IOException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository repository;

    @InjectMocks
    private UserService userService;

    private User user;

    @BeforeEach
    void setUp() throws IOException {
        ObjectMapper mapper = new ObjectMapper();
        var resource = new ClassPathResource("data/user.json");
        var userData = mapper.readTree(resource.getInputStream());

        user = User.builder()
                .id(userData.get("id").asLong())
                .name(userData.get("name").asText())
                .lastName(userData.get("lastName").asText())
                .email(userData.get("email").asText())
                .password("encoded_password")
                .role(Role.valueOf(userData.get("role").asText()))
                .build();
    }

    @Test
    void saveShouldReturnSavedUser() {
        when(repository.save(user)).thenReturn(user);

        User result = userService.save(user);

        assertEquals(user, result);
        verify(repository, times(1)).save(user);
    }

    @Test
    void createWhenEmailNotExistsShouldCreateUser() {
        when(repository.existsByEmail(user.getEmail())).thenReturn(false);
        when(repository.save(user)).thenReturn(user);

        User result = userService.create(user);

        assertEquals(user, result);
        verify(repository).existsByEmail(user.getEmail());
        verify(repository).save(user);
    }

    @Test
    void createWhenEmailExistsShouldThrowRuntimeException() {
        when(repository.existsByEmail(user.getEmail())).thenReturn(true);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> userService.create(user));

        assertEquals("Пользователь с таким email уже существует", ex.getMessage());
        verify(repository, never()).save(any());
    }

    @Test
    void getByEmailWhenUserExistsShouldReturnUser() {
        when(repository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));

        User result = userService.getByEmail(user.getEmail());

        assertEquals(user, result);
    }

    @Test
    void getByEmailWhenUserNotFoundShouldThrowUsernameNotFoundException() {
        when(repository.findByEmail("unknown@example.com")).thenReturn(Optional.empty());

        assertThrows(UsernameNotFoundException.class,
                () -> userService.getByEmail("unknown@example.com"));
    }

    @Test
    void userDetailsServiceShouldLoadUserByEmail() {
        when(repository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));

        var uds = userService.userDetailsService();
        var result = uds.loadUserByUsername(user.getEmail());

        assertEquals(user.getEmail(), result.getUsername());
    }

    @Test
    void getCurrentUserShouldReturnAuthenticatedUser() {
        Authentication authentication = mock(Authentication.class);
        SecurityContext securityContext = mock(SecurityContext.class);

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getName()).thenReturn(user.getEmail());
        when(repository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));

        SecurityContextHolder.setContext(securityContext);

        User result = userService.getCurrentUser();

        assertEquals(user, result);
    }

    @Test
    void getAdminShouldSetRoleAdmin() {
        Authentication authentication = mock(Authentication.class);
        SecurityContext securityContext = mock(SecurityContext.class);

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getName()).thenReturn(user.getEmail());
        when(repository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));
        when(repository.save(user)).thenReturn(user);

        SecurityContextHolder.setContext(securityContext);

        userService.getAdmin();

        assertEquals(Role.ROLE_ADMIN, user.getRole());
        verify(repository).save(user);
    }
}