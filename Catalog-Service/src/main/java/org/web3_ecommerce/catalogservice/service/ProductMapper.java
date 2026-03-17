package org.web3_ecommerce.catalogservice.service;

import org.springframework.stereotype.Component;
import org.web3_ecommerce.catalogservice.dto.ProductRequestDTO;
import org.web3_ecommerce.catalogservice.dto.ProductResponseDTO;
import org.web3_ecommerce.catalogservice.entity.Category;
import org.web3_ecommerce.catalogservice.entity.Product;
import org.web3_ecommerce.catalogservice.entity.Store;

@Component
public class ProductMapper {

    public ProductResponseDTO toDTO(Product product) {
        ProductResponseDTO dto = new ProductResponseDTO();

        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());
        dto.setPrice(product.getPrice());
        dto.setImage(product.getImage());
        dto.setUrl(product.getUrl());

        dto.setCategoryName(product.getCategory().getName());
        dto.setStoreName(product.getStore().getName());

        return dto;
    }

    public Product toEntity(ProductRequestDTO dto, Category category, Store store) {
        Product product = new Product();

        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setImage(dto.getImage());
        product.setUrl(dto.getUrl());

        product.setCategory(category);
        product.setStore(store);

        return product;
    }
}
