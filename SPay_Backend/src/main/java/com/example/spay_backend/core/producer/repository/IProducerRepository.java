package com.example.spay_backend.core.producer.repository;

import com.example.spay_backend.core.producer.model.Producer;
import com.example.spay_backend.core.services.model.Services;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IProducerRepository extends JpaRepository<Producer, UUID> {
    Optional<Producer> findProducerByIdAndActive(UUID id, Boolean active);
    List<Producer> findAllByActive(Boolean active);
    long countAllByActive(Boolean active);
    @Query("SELECT s FROM Producer p JOIN p.services s WHERE p.id = :pId  AND p.active = :active")
    List<Services> findAllServicesForProducer(@Param("pId")  UUID pId, Boolean active);
}
