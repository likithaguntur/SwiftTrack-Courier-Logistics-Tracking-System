
package com.courier.courier_tracking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.courier.courier_tracking.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

}
