package org.web3_ecommerce.catalogservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.web3_ecommerce.catalogservice.entity.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}