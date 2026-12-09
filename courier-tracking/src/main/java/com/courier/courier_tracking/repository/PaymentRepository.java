
package com.courier.courier_tracking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.courier.courier_tracking.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

}
