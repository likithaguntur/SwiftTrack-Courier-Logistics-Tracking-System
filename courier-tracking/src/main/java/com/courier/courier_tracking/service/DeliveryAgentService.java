
package com.courier.courier_tracking.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.courier.courier_tracking.entity.DeliveryAgent;
import com.courier.courier_tracking.repository.DeliveryAgentRepository;

@Service
public class DeliveryAgentService {

    private final DeliveryAgentRepository deliveryAgentRepository;

    public DeliveryAgentService(DeliveryAgentRepository deliveryAgentRepository) {
        this.deliveryAgentRepository = deliveryAgentRepository;
    }

    public DeliveryAgent saveDeliveryAgent(DeliveryAgent deliveryAgent) {
        return deliveryAgentRepository.save(deliveryAgent);
    }

    public List<DeliveryAgent> getAllDeliveryAgents() {
        return deliveryAgentRepository.findAll();
    }
}
