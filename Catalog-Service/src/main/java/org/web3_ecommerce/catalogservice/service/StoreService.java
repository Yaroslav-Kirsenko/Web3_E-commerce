package org.web3_ecommerce.catalogservice.service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.web3_ecommerce.catalogservice.entity.Store;
import org.web3_ecommerce.catalogservice.repository.StoreRepository;

@Service
@RequiredArgsConstructor
public class StoreService {

    private final StoreRepository storeRepository;

    public Store create(Store store) {
        return storeRepository.save(store);
    }
}
