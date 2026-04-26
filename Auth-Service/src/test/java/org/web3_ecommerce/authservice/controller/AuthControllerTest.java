package org.web3_ecommerce.authservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;
import org.springframework.boot.autoconfigure.security.servlet.SecurityFilterAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.web3_ecommerce.authservice.config.TestSecurityConfig;
import org.web3_ecommerce.authservice.dto.JwtAuthenticationResponse;
import org.web3_ecommerce.authservice.dto.SignInRequest;
import org.web3_ecommerce.authservice.dto.SignUpRequest;
import org.web3_ecommerce.authservice.repo.TokenRepository;
import org.web3_ecommerce.authservice.service.AuthService;
import org.web3_ecommerce.authservice.service.JwtService;
import org.web3_ecommerce.authservice.service.UserService;

import java.io.IOException;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(
        controllers = AuthController.class,
        excludeAutoConfiguration = {
                SecurityAutoConfiguration.class,
                SecurityFilterAutoConfiguration.class
        }
)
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

    @MockBean
    private TokenRepository tokenRepository;

    private SignUpRequest signUpRequest;
    private SignInRequest signInRequest;

    @BeforeEach
    void setUp() throws IOException {
        ObjectMapper mapper = new ObjectMapper();
        var resource = new ClassPathResource("data/user.json");
        var userData = mapper.readTree(resource.getInputStream());

        signUpRequest = new SignUpRequest();
        signUpRequest.setName(userData.get("name").asText());
        signUpRequest.setLastName(userData.get("lastName").asText());
        signUpRequest.setEmail(userData.get("email").asText());
        signUpRequest.setPassword(userData.get("password").asText());

        signInRequest = new SignInRequest();
        signInRequest.setEmail(userData.get("email").asText());
        signInRequest.setPassword(userData.get("password").asText());
    }

    @Test
    void signUpShouldReturn200AndToken() throws Exception {
        JwtAuthenticationResponse response = new JwtAuthenticationResponse("mocked_token");
        when(authService.signUp(any(SignUpRequest.class))).thenReturn(response);

        mockMvc.perform(post("/auth/sign-up")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signUpRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("mocked_token"));
    }

    @Test
    void signInShouldReturn200AndToken() throws Exception {
        JwtAuthenticationResponse response = new JwtAuthenticationResponse("mocked_token");
        when(authService.signIn(any(SignInRequest.class))).thenReturn(response);

        mockMvc.perform(post("/auth/sign-in")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signInRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("mocked_token"));
    }

    @Test
    void signUpWithEmptyBodyShouldReturn400() throws Exception {
        mockMvc.perform(post("/auth/sign-up")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void signInWithEmptyBodyShouldReturn400() throws Exception {
        mockMvc.perform(post("/auth/sign-in")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest());
    }
}