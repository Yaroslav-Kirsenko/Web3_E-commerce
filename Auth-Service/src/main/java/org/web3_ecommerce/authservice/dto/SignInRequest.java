package org.web3_ecommerce.authservice.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class SignInRequest {

    @NotBlank(message = "Not null")
    private String email;

    @NotBlank(message = "Not null")
    @Size(min = 8, max = 255, message = "Size password min 8!")
    private String password;
}