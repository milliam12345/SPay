package com.example.spay_backend.core.location.repository;

import com.example.spay_backend.core.location.model.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository

public interface ILocationRepository extends JpaRepository<Location, UUID> {
    Optional<Location> findLocationByIdAndActive(UUID id, Boolean active);
    List<Location> findAllByActive(Boolean active);
    long countAllByActive(Boolean active);

}
