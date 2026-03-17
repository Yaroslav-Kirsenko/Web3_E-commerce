package org.web3_ecommerce.catalogservice.dto;

import lombok.Data;

@Data
public class ProductResponseDTO {

    private Long id;
    private String name;
    private String description;
    private double price;

    private String image;
    private String url;

    private String categoryName;
    private String storeName;
}
