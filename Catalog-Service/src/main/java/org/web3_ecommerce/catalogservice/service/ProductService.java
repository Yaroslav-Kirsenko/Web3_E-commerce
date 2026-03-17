package org.web3_ecommerce.catalogservice.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.web3_ecommerce.catalogservice.dto.ProductRequestDTO;
import org.web3_ecommerce.catalogservice.dto.ProductResponseDTO;
import org.web3_ecommerce.catalogservice.entity.Category;
import org.web3_ecommerce.catalogservice.entity.Product;
import org.web3_ecommerce.catalogservice.entity.Store;
import org.web3_ecommerce.catalogservice.repository.CategoryRepository;
import org.web3_ecommerce.catalogservice.repository.ProductRepository;
import org.web3_ecommerce.catalogservice.repository.StoreRepository;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final StoreRepository storeRepository;
    private final ProductMapper mapper;

    public ProductResponseDTO create(ProductRequestDTO dto) {

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Store store = storeRepository.findById(dto.getStoreId())
                .orElseThrow(() -> new RuntimeException("Store not found"));

        Product product = mapper.toEntity(dto, category, store);

        return mapper.toDTO(productRepository.save(product));
    }

    public Page<ProductResponseDTO> getAll(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        return productRepository.findAll(pageable)
                .map(mapper::toDTO);
    }

    public ProductResponseDTO getById(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        return mapper.toDTO(product);
    }

}