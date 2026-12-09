
package com.courier.courier_tracking.service;

import org.springframework.stereotype.Service;

import com.courier.courier_tracking.entity.Shipment;
import com.courier.courier_tracking.repository.ShipmentRepository;

import java.util.List;

@Service
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;

    public ShipmentService(ShipmentRepository shipmentRepository) {
        this.shipmentRepository = shipmentRepository;
    }

    // Create or update shipment
    public Shipment saveShipment(Shipment shipment) {
        return shipmentRepository.save(shipment);
    }

    // Get all shipments
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }

    // Get shipment by ID
    public Shipment getShipmentById(Long id) {
        return shipmentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Shipment not found"));
    }

    // Delete shipment
    public void deleteShipment(Shipment shipment) {
        shipmentRepository.delete(shipment);
    }
}
