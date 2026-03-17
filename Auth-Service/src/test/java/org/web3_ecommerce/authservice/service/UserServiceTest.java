package org.web3_ecommerce.authservice.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.web3_ecommerce.authservice.entity.Role;
import org.web3_ecommerce.authservice.entity.User;
import org.web3_ecommerce.authservice.repo.UserRepository;
import org.web3_ecommerce.authservice.service.UserService;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository repository;

    @InjectMocks
    private UserService userService;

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

    // save()
    @Test
    void save_ShouldReturnSavedUser() {
        when(repository.save(testUser)).thenReturn(testUser);

        User result = userService.save(testUser);

        assertEquals(testUser, result);
        verify(repository, times(1)).save(testUser);
    }

    // create() — успех
    @Test
    void create_WhenEmailNotExists_ShouldCreateUser() {
        when(repository.existsByEmail(testUser.getEmail())).thenReturn(false);
        when(repository.save(testUser)).thenReturn(testUser);

        User result = userService.create(testUser);

        assertEquals(testUser, result);
        verify(repository).existsByEmail(testUser.getEmail());
        verify(repository).save(testUser);
    }

    // create() — дубликат email
    @Test
    void create_WhenEmailExists_ShouldThrowRuntimeException() {
        when(repository.existsByEmail(testUser.getEmail())).thenReturn(true);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> userService.create(testUser));

        assertEquals("Пользователь с таким email уже существует", ex.getMessage());
        verify(repository, never()).save(any());
    }

    // getByEmail() — найден
    @Test
    void getByEmail_WhenUserExists_ShouldReturnUser() {
        when(repository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));

        User result = userService.getByEmail(testUser.getEmail());

        assertEquals(testUser, result);
    }

    // getByEmail() — не найден
    @Test
    void getByEmail_WhenUserNotFound_ShouldThrowUsernameNotFoundException() {
        when(repository.findByEmail("unknown@example.com")).thenReturn(Optional.empty());

        assertThrows(UsernameNotFoundException.class,
                () -> userService.getByEmail("unknown@example.com"));
    }

    // userDetailsService()
    @Test
    void userDetailsService_ShouldLoadUserByEmail() {
        when(repository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));

        var uds = userService.userDetailsService();
        var result = uds.loadUserByUsername(testUser.getEmail());

        assertEquals(testUser.getEmail(), result.getUsername());
    }

    // getCurrentUser()
    @Test
    void getCurrentUser_ShouldReturnAuthenticatedUser() {
        Authentication authentication = mock(Authentication.class);
        SecurityContext securityContext = mock(SecurityContext.class);

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getName()).thenReturn(testUser.getEmail());
        when(repository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));

        SecurityContextHolder.setContext(securityContext);

        User result = userService.getCurrentUser();

        assertEquals(testUser, result);
    }

    // getAdmin()
    @Test
    void getAdmin_ShouldSetRoleAdmin() {
        Authentication authentication = mock(Authentication.class);
        SecurityContext securityContext = mock(SecurityContext.class);

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getName()).thenReturn(testUser.getEmail());
        when(repository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(repository.save(testUser)).thenReturn(testUser);

        SecurityContextHolder.setContext(securityContext);

        userService.getAdmin();

        assertEquals(Role.ROLE_ADMIN, testUser.getRole());
        verify(repository).save(testUser);
    }
}