
package com.courier.courier_tracking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.courier.courier_tracking.entity.DeliveryAgent;

public interface DeliveryAgentRepository extends JpaRepository<DeliveryAgent, Long> {

}
