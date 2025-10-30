package com.example.spay_backend.core.services.repository;

import com.example.spay_backend.core.services.model.Services;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IServiceRepository extends JpaRepository<Services, UUID> {
    Optional<Services> findServicesByIdAndActive(UUID theId, Boolean active);
    List<Services> findAllServicesByActive(Boolean active);
    long countServicesByActive(Boolean active);
}
