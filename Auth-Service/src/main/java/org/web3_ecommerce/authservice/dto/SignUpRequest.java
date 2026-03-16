package org.web3_ecommerce.authservice.dto;

import lombok.Data;
import org.web3_ecommerce.authservice.model.Role;

@Data
public class SignUpRequest {

    private Long id;
    private String name;
    private String LastName;
    private String email;
    private String password;
    private Role role;
}