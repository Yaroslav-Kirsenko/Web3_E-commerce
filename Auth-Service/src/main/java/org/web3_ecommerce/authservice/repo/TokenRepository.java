package org.web3_ecommerce.authservice.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.web3_ecommerce.authservice.entity.Token;

import java.util.List;
import java.util.Optional;

public interface TokenRepository extends JpaRepository<Token, Long> {

    List<Token> findByUserIdAndRevokedFalse(Long userId);
    Optional<Token> findByToken(String token);
}