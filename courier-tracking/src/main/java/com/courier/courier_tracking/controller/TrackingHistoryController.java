
package com.courier.courier_tracking.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.courier.courier_tracking.entity.Shipment;
import com.courier.courier_tracking.entity.TrackingHistory;
import com.courier.courier_tracking.repository.ShipmentRepository;
import com.courier.courier_tracking.repository.TrackingHistoryRepository;

@RestController
@RequestMapping("/trackingHistory")
public class TrackingHistoryController {

    private final TrackingHistoryRepository trackingHistoryRepository;
    private final ShipmentRepository shipmentRepository;

    public TrackingHistoryController(
            TrackingHistoryRepository trackingHistoryRepository,
            ShipmentRepository shipmentRepository) {

        this.trackingHistoryRepository = trackingHistoryRepository;
        this.shipmentRepository = shipmentRepository;
    }

    // Create tracking history
    @PostMapping
    public TrackingHistory createTrackingHistory(
            @RequestBody TrackingHistory trackingHistory) {

        // Shipment ID is compulsory
        if (trackingHistory.getShipment() == null
                || trackingHistory.getShipment().getId() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Shipment ID is required");
        }

        // Check whether shipment exists
        Shipment shipment = shipmentRepository
                .findById(trackingHistory.getShipment().getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Shipment not found"));

        // Set the actual shipment relationship
        trackingHistory.setShipment(shipment);

        return trackingHistoryRepository.save(trackingHistory);
    }

    // Get all tracking history
    @GetMapping
    public List<TrackingHistory> getAllTrackingHistory() {

        return trackingHistoryRepository.findAll();
    }

    // Get tracking history by shipment ID
    @GetMapping("/shipment/{shipmentId}")
    public List<TrackingHistory> getTrackingHistoryByShipmentId(
            @PathVariable Long shipmentId) {

        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Shipment not found"));

        return trackingHistoryRepository
                .findByShipmentOrderByTimestampAsc(shipment);
    }

    // Delete tracking history by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTrackingHistory(
            @PathVariable Long id) {

        TrackingHistory history = trackingHistoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Tracking history not found"));

        trackingHistoryRepository.delete(history);

        return ResponseEntity.ok(
                "Tracking history deleted successfully");
    }

    // Update tracking history by ID
    @PutMapping("/{id}")
    public TrackingHistory updateTrackingHistory(
            @PathVariable Long id,
            @RequestBody TrackingHistory updatedHistory) {

        TrackingHistory existingHistory =
                trackingHistoryRepository.findById(id)
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Tracking history not found"));

        existingHistory.setLocation(updatedHistory.getLocation());
        existingHistory.setStatus(updatedHistory.getStatus());
        existingHistory.setTimestamp(updatedHistory.getTimestamp());

        if (updatedHistory.getShipment() != null
                && updatedHistory.getShipment().getId() != null) {

            Shipment shipment = shipmentRepository
                    .findById(updatedHistory.getShipment().getId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Shipment not found"));

            existingHistory.setShipment(shipment);
        }

        return trackingHistoryRepository.save(existingHistory);
    }
}
