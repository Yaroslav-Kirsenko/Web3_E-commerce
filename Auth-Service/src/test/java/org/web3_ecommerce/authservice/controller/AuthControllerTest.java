package org.web3_ecommerce.authservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.web3_ecommerce.authservice.dto.JwtAuthenticationResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.service.AuthService;
import org.web3_ecommerce.authservice.service.JwtService;
import org.web3_ecommerce.authservice.service.UserService;
import org.springframework.security.test.context.support.WithMockUser;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AuthController.class)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

    @MockBean
    private JwtService jwtService;

    @MockBean
    private UserService userService;

    // POST /auth/sign-up — успешная регистрация
    @Test
    @WithMockUser
    void signUp_ShouldReturn200AndToken() throws Exception {
        SignUpRequest request = new SignUpRequest();
        request.setName("John");
        request.setLastName("Doe");
        request.setEmail("john@example.com");
        request.setPassword("password123");

        JwtAuthenticationResponse response = new JwtAuthenticationResponse("mocked_token");

        when(authService.signUp(any(SignUpRequest.class))).thenReturn(response);

        mockMvc.perform(post("/auth/sign-up")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("mocked_token"));
    }

    // POST /auth/sign-in — успешная аутентификация
    @Test
    @WithMockUser
    void signIn_ShouldReturn200AndToken() throws Exception {
        SignInRequest request = new SignInRequest();
        request.setEmail("john@example.com");
        request.setPassword("password123");

        JwtAuthenticationResponse response = new JwtAuthenticationResponse("mocked_token");

        when(authService.signIn(any(SignInRequest.class))).thenReturn(response);

        mockMvc.perform(post("/auth/sign-in")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("mocked_token"));
    }

    // POST /auth/sign-up — невалидное тело запроса
    @Test
    @WithMockUser
    void signUp_WithEmptyBody_ShouldReturn400() throws Exception {
        mockMvc.perform(post("/auth/sign-up")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest());
    }

    // POST /auth/sign-in — невалидное тело запроса
    @Test
    @WithMockUser
    void signIn_WithEmptyBody_ShouldReturn400() throws Exception {
        mockMvc.perform(post("/auth/sign-in")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest());
    }
}