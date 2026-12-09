
package com.courier.courier_tracking.service;

import org.springframework.stereotype.Service;

import com.courier.courier_tracking.entity.Customer;
import com.courier.courier_tracking.repository.CustomerRepository;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }
}
