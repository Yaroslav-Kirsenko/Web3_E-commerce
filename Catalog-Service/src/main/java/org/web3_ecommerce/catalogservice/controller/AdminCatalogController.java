package org.web3_ecommerce.catalogservice.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.web3_ecommerce.catalogservice.dto.ProductRequestDTO;
import org.web3_ecommerce.catalogservice.dto.ProductResponseDTO;
import org.web3_ecommerce.catalogservice.entity.Category;
import org.web3_ecommerce.catalogservice.entity.Store;
import org.web3_ecommerce.catalogservice.service.CategoryService;
import org.web3_ecommerce.catalogservice.service.ProductService;
import org.web3_ecommerce.catalogservice.service.StoreService;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminCatalogController {

    private final ProductService productService;
    private final CategoryService categoryService;
    private final StoreService storeService;

    // 🛍️ PRODUCT

    @PostMapping("/products")
    public ProductResponseDTO createProduct(@RequestBody ProductRequestDTO dto) {
        return productService.create(dto);
    }

    // 📂 CATEGORY

    @PostMapping("/categories")
    public Category createCategory(@RequestBody Category category) {
        return categoryService.create(category);
    }

    // 🏪 STORE

    @PostMapping("/stores")
    public Store createStore(@RequestBody Store store) {
        return storeService.create(store);
    }
}