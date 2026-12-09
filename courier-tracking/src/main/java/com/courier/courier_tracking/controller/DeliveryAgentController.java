
package com.courier.courier_tracking.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.courier.courier_tracking.entity.DeliveryAgent;
import com.courier.courier_tracking.repository.DeliveryAgentRepository;
import com.courier.courier_tracking.service.DeliveryAgentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/deliveryAgents")
public class DeliveryAgentController {

    private final DeliveryAgentService deliveryAgentService;
    private final DeliveryAgentRepository deliveryAgentRepository;

    public DeliveryAgentController(
            DeliveryAgentService deliveryAgentService,
            DeliveryAgentRepository deliveryAgentRepository) {

        this.deliveryAgentService = deliveryAgentService;
        this.deliveryAgentRepository = deliveryAgentRepository;
    }

    // Create a delivery agent
    @PostMapping
    public DeliveryAgent createDeliveryAgent(
            @Valid @RequestBody DeliveryAgent deliveryAgent) {

        return deliveryAgentService.saveDeliveryAgent(deliveryAgent);
    }

    // Get all delivery agents
    @GetMapping
    public List<DeliveryAgent> getAllDeliveryAgents() {
        return deliveryAgentService.getAllDeliveryAgents();
    }

    // Get delivery agent by ID
    @GetMapping("/{id}")
    public DeliveryAgent getDeliveryAgentById(@PathVariable Long id) {

        return deliveryAgentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Delivery Agent not found"));
    }

    // Update delivery agent by ID
    @PutMapping("/{id}")
    public DeliveryAgent updateDeliveryAgent(
            @PathVariable Long id,
            @Valid @RequestBody DeliveryAgent updatedAgent) {

        DeliveryAgent existingAgent = deliveryAgentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Delivery Agent not found"));

        existingAgent.setName(updatedAgent.getName());
        existingAgent.setContact(updatedAgent.getContact());
        existingAgent.setVehicleNo(updatedAgent.getVehicleNo());
        existingAgent.setRating(updatedAgent.getRating());
        existingAgent.setAvailability(updatedAgent.isAvailability());
        existingAgent.setStatus(updatedAgent.isStatus());

        return deliveryAgentRepository.save(existingAgent);
    }

    // Delete delivery agent by ID
    @DeleteMapping("/{id}")
    public String deleteDeliveryAgent(@PathVariable Long id) {

        DeliveryAgent deliveryAgent = deliveryAgentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Delivery Agent not found"));

        deliveryAgentRepository.delete(deliveryAgent);

        return "Delivery Agent deleted successfully";
    }
}
