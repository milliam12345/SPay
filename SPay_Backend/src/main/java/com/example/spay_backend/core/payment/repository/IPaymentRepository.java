package com.example.spay_backend.core.payment.repository;

import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.util.payment.EPayment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IPaymentRepository extends JpaRepository<Payment, UUID> {
    Optional<Payment> findPaymentByIdAndActive(UUID id, Boolean active);
    Page<Payment> findPaymentByActive(Boolean active, Pageable pageable);
    long countAllByActive(Boolean active);

    List<Payment> findAllByPaymentStatusAndActive(EPayment paymentStatus, Boolean active);
    @Query("SELECT p FROM Payment p WHERE p.active = :active AND p.paymentStatus = :paymentStatus AND p.createdAt  BETWEEN :start AND :end ORDER BY p.createdAt DESC")
    List<Payment> findAllByActiveAndPaymentStatusAndDate(@Param("active")  Boolean active,@Param("paymentStatus") EPayment paymentStatus, @Param("start") Date start, @Param("end") Date end );

    List<Payment> findAllByProducer_IdAndActive(UUID producerId, Boolean active);
    @Query("SELECT p FROM Payment p WHERE p.producer.id = :pId AND p.paymentDate BETWEEN :start  AND :end AND p.active = :active ORDER BY p.paymentDate DESC")
    List<Payment> findAllByProducerAndDateAndActive(@Param("pId") UUID producerId, @Param("start") Date start, @Param("end") Date end, @Param("active") Boolean active);

    List<Payment> findAllByServices_IdAndActive(UUID servicesId, Boolean active, Sort sort);
    @Query("SELECT p FROM Payment p WHERE p.services.id = :sId AND p.paymentDate BETWEEN :start  AND :end AND p.active = :active ORDER BY p.paymentDate DESC")
    List<Payment> findAllByServicesAndDateAndActive(@Param("sId") UUID producerId, @Param("start") Date start, @Param("end") Date end, @Param("active") Boolean active);

}
