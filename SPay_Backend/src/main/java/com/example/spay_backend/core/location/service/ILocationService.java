package com.example.spay_backend.core.location.service;

import com.example.spay_backend.core.location.model.Location;
import jakarta.validation.constraints.AssertTrue;

import java.util.List;
import java.util.UUID;

public interface ILocationService {
    Location locationSave(Location theLocation);
    Location locationUpdate(Location theLocation);
    Location locationDelete(Location theLocation);
    Location findLocationById(UUID theLocationId);
    List<Location> findAllLocationByState(Boolean state);
    long countAllLocationByState(Boolean state);
}
