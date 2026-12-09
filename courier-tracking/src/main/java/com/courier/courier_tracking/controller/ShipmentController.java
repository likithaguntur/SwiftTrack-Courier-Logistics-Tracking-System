
package com.courier.courier_tracking.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.courier.courier_tracking.entity.Shipment;
import com.courier.courier_tracking.entity.TrackingHistory;
import com.courier.courier_tracking.repository.ShipmentRepository;
import com.courier.courier_tracking.repository.TrackingHistoryRepository;
import com.courier.courier_tracking.repository.PackageEntryRepository;
import com.courier.courier_tracking.repository.WarehouseRepository;
import com.courier.courier_tracking.repository.PaymentRepository;

import com.courier.courier_tracking.entity.PackageEntry;
import com.courier.courier_tracking.entity.Warehouse;
import com.courier.courier_tracking.entity.Payment;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/shipments")
public class ShipmentController {

    @Autowired
    private ShipmentRepository shipmentRepository;

    @Autowired
    private TrackingHistoryRepository trackingHistoryRepository;

    @Autowired
    private PackageEntryRepository packageEntryRepository;

    @Autowired
    private WarehouseRepository warehouseRepository;

    @Autowired
    private PaymentRepository paymentRepository;


    // Get all shipments
    @GetMapping
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }


    // Get shipment by ID
    @GetMapping("/{id}")
    public Shipment getShipmentById(@PathVariable Long id) {

        return shipmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));
    }


    // Add new shipment and create initial tracking history
    @PostMapping
    public Shipment addShipment(@Valid @RequestBody Shipment shipment) {

        Shipment savedShipment = shipmentRepository.save(shipment);

        TrackingHistory history = new TrackingHistory();

        history.setShipment(savedShipment);
        history.setLocation(savedShipment.getSource());
        history.setStatus(savedShipment.getStatus());
        history.setTimestamp(LocalDateTime.now());

        trackingHistoryRepository.save(history);

        return savedShipment;
    }


    // Update shipment details and create history when status changes
    @PutMapping("/{id}")
    public Shipment updateShipment(
            @PathVariable Long id,
            @Valid @RequestBody Shipment updatedShipment) {

        Shipment existingShipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));

        String previousStatus = existingShipment.getStatus();

        existingShipment.setTrackingNumber(
                updatedShipment.getTrackingNumber());

        existingShipment.setSource(
                updatedShipment.getSource());

        existingShipment.setDestination(
                updatedShipment.getDestination());

        existingShipment.setWeight(
                updatedShipment.getWeight());

        existingShipment.setShipmentDate(
                updatedShipment.getShipmentDate());

        existingShipment.setDeliveryDate(
                updatedShipment.getDeliveryDate());

        existingShipment.setStatus(
                updatedShipment.getStatus());

        // Preserve existing customer, agent, package,
        // warehouse and payment relationships.
        // These relationships are not sent in the frontend edit request.

        Shipment savedShipment = shipmentRepository.save(existingShipment);

        // Create tracking history only when status changes
        if (!Objects.equals(previousStatus, savedShipment.getStatus())) {

            TrackingHistory history = new TrackingHistory();

            history.setShipment(savedShipment);
            history.setLocation(savedShipment.getSource());
            history.setStatus(savedShipment.getStatus());
            history.setTimestamp(LocalDateTime.now());

            trackingHistoryRepository.save(history);
        }

        return savedShipment;
    }


    // Assign package to shipment
    @PutMapping("/{shipmentId}/package/{packageId}")
    public Shipment assignPackage(
            @PathVariable Long shipmentId,
            @PathVariable Long packageId) {

        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));

        PackageEntry packageEntry = packageEntryRepository.findById(packageId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Package not found"));

        shipment.setPackageEntry(packageEntry);

        return shipmentRepository.save(shipment);
    }


    // Assign warehouse to shipment
    @PutMapping("/{shipmentId}/warehouse/{warehouseId}")
    public Shipment assignWarehouse(
            @PathVariable Long shipmentId,
            @PathVariable Long warehouseId) {

        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));

        Warehouse warehouse = warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Warehouse not found"));

        shipment.setWarehouse(warehouse);

        return shipmentRepository.save(shipment);
    }


    // Assign payment to shipment
    @PutMapping("/{shipmentId}/payment/{paymentId}")
    public Shipment assignPayment(
            @PathVariable Long shipmentId,
            @PathVariable Long paymentId) {

        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Payment not found"));

        shipment.setPayment(payment);

        return shipmentRepository.save(shipment);
    }


    // Update shipment status and create tracking history
    @PutMapping("/{shipmentId}/status/{status}")
    public Shipment updateShipmentStatus(
            @PathVariable Long shipmentId,
            @PathVariable String status) {

        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));

        // Avoid duplicate history if status is unchanged
        if (Objects.equals(shipment.getStatus(), status)) {
            return shipment;
        }

        shipment.setStatus(status);

        Shipment savedShipment = shipmentRepository.save(shipment);

        TrackingHistory history = new TrackingHistory();

        history.setShipment(savedShipment);
        history.setLocation(savedShipment.getSource());
        history.setStatus(savedShipment.getStatus());
        history.setTimestamp(LocalDateTime.now());

        trackingHistoryRepository.save(history);

        return savedShipment;
    }


    // Delete shipment and its tracking history
    @DeleteMapping("/{id}")
    public String deleteShipment(@PathVariable Long id) {

        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shipment not found"));

        trackingHistoryRepository.deleteAll(
                trackingHistoryRepository
                        .findByShipmentOrderByTimestampAsc(shipment));

        shipmentRepository.delete(shipment);

        return "Shipment deleted successfully";
    }
}
