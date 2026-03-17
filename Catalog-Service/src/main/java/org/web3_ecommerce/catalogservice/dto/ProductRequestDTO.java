package org.web3_ecommerce.catalogservice.dto;

import lombok.Data;

@Data
public class ProductRequestDTO {

    private String name;
    private String description;
    private double price;

    private String image;
    private String url;

    private Long categoryId;
    private Long storeId;
}