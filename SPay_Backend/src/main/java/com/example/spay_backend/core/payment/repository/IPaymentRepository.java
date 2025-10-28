package com.example.spay_backend.core.payment.repository;

import com.example.spay_backend.core.payment.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IPaymentRepository extends JpaRepository<Payment, UUID> {
    Optional<Payment> findPaymentByIdAndActive(UUID id, Boolean active);
    List<Payment> findPaymentByActive(Boolean active);
}
