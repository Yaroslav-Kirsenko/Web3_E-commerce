package org.web3_ecommerce.scraperservice.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.web3_ecommerce.scraperservice.entity.ScrapeLog;

import java.util.Optional;

@Repository
public interface ScrapeLogRepository extends JpaRepository<ScrapeLog, Long> {

    Page<ScrapeLog> findAllByOrderByStartedAtDesc(Pageable pageable);

    Optional<ScrapeLog> findTopByOrderByStartedAtDesc();
}