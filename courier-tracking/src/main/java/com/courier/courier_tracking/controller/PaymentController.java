package com.courier.courier_tracking.controller;

import java.util.List;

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

import com.courier.courier_tracking.entity.Payment;
import com.courier.courier_tracking.repository.PaymentRepository;
import com.courier.courier_tracking.repository.ShipmentRepository;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    private final PaymentRepository paymentRepository;
    private final ShipmentRepository shipmentRepository;

    public PaymentController(
            PaymentRepository paymentRepository,
            ShipmentRepository shipmentRepository) {

        this.paymentRepository = paymentRepository;
        this.shipmentRepository = shipmentRepository;
    }

    // Create a new payment
    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        return paymentRepository.save(payment);
    }

    // Get all payments
    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // Get payment by ID
    @GetMapping("/{id}")
    public Payment getPaymentById(@PathVariable Long id) {

        return paymentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Payment not found"));
    }

    // Update payment by ID
    @PutMapping("/{id}")
    public Payment updatePayment(
            @PathVariable Long id,
            @RequestBody Payment updatedPayment) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Payment not found"));

        payment.setAmount(updatedPayment.getAmount());
        payment.setPaymentDateTime(updatedPayment.getPaymentDateTime());
        payment.setPaymentMethod(updatedPayment.getPaymentMethod());
        payment.setPaymentStatus(updatedPayment.getPaymentStatus());

        return paymentRepository.save(payment);
    }

    // Delete payment by ID
    @DeleteMapping("/{id}")
    public String deletePayment(@PathVariable Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Payment not found"));

        // Check whether payment is assigned to a shipment
        if (shipmentRepository.existsByPayment_Id(id)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete this payment because it is assigned to a shipment.");
        }

        paymentRepository.delete(payment);

        return "Payment deleted successfully";
    }
}