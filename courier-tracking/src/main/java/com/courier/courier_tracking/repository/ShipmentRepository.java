package com.courier.courier_tracking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.courier.courier_tracking.entity.Shipment;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

    // Check whether package is assigned to a shipment
    boolean existsByPackageEntry_Id(Long packageEntryId);

    // Check whether payment is assigned to a shipment
    boolean existsByPayment_Id(Long paymentId);

}