package com.example.spay_backend.core.location.service;

import com.example.spay_backend.core.location.model.Location;
import com.example.spay_backend.core.location.repository.ILocationRepository;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LocationServiceImpl implements ILocationService{

    private final ILocationRepository locationRepository;

    @Override
    public Location locationSave(Location theLocation) {
        return  locationRepository.save(theLocation);
    }

    @Override
    public Location locationUpdate(Location theLocation) {
        Location foundExitLocation = findLocationById(theLocation.getId());
        if (!Objects.isNull(foundExitLocation)) {
            foundExitLocation.setProvinceState(theLocation.getProvinceState());
            foundExitLocation.setDistrictState(theLocation.getDistrictState());
            foundExitLocation.setSectorState(theLocation.getSectorState());
            foundExitLocation.setVillage(theLocation.getVillage());
            foundExitLocation.setCell(theLocation.getCell());
            return  locationRepository.save(foundExitLocation);
        }
        throw new ObjectNotFoundException(Location.class, "LOCATION NOT FOUND");
    }

    @Override
    public Location locationDelete(Location theLocation) {
        Location foundExitLocation = findLocationById(theLocation.getId());
        if (!Objects.isNull(foundExitLocation)) {
            foundExitLocation.setActive(Boolean.FALSE);
            return  locationRepository.save(foundExitLocation);
        }
        throw new ObjectNotFoundException(Location.class, "LOCATION NOT FOUND");
    }

    @Override
    public Location findLocationById(UUID theLocationId) {
        Location theLocation =  locationRepository.findLocationByIdAndActive(theLocationId, Boolean.TRUE)
                .orElseThrow( ()  -> new ObjectNotFoundException(Location.class,"LOCATION NOT  FOUND"));
        return theLocation;
    }

    @Override
    public List<Location> findAllLocationByState(Boolean state) {
        return locationRepository.findAllByActive(Boolean.TRUE);
    }

    @Override
    public long countAllLocationByState(Boolean state) {
        return locationRepository.countAllByActive(Boolean.TRUE);
    }
}
