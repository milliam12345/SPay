package com.example.spay_backend.core.services.service;

import com.example.spay_backend.core.services.model.Services;
import com.example.spay_backend.core.services.repository.IServiceRepository;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ServicesServiceImpl implements IServicesService {
    
    private final IServiceRepository  serviceRepository;
    
    @Override
    public Services serviceSave(Services theServices) {
        return serviceRepository.save(theServices);
    }

    @Override
    public Services serviceUpdate(Services theServices) {
        Services existingService = findServicesByIdAndActive(theServices.getId(), Boolean.TRUE);
        if(Objects.nonNull(existingService)) {
            existingService.setNames(theServices.getNames());
            existingService.setPrice(theServices.getPrice());
            return serviceRepository.save(existingService);
        }
        throw new ObjectNotFoundException(Services.class, "SERVICE NOT FOUND");
    }

    @Override
    public Services serviceDelete(Services theServices) {
        Services existingService = findServicesByIdAndActive(theServices.getId(), Boolean.TRUE);
        if(Objects.nonNull(existingService)) {
            existingService.setActive(Boolean.FALSE);
            return serviceRepository.save(existingService);
        }
        throw new ObjectNotFoundException(Services.class, "SERVICE NOT FOUND");
    }

    @Override
    public long countServicesByActive(Boolean active) {
        return serviceRepository.countServicesByActive(Boolean.TRUE);
    }

    @Override
    public Services findServicesByIdAndActive(UUID theId, Boolean active) {
        Services theServices = serviceRepository.findServicesByIdAndActive(theId, Boolean.TRUE)
                .orElseThrow( () -> new ObjectNotFoundException(Services.class, "SERVICE NOT FOUND"));
        return theServices;
    }

    @Override
    public List<Services> findAllServicesByActive(Boolean active) {
        return serviceRepository.findAllServicesByActive(active);
    }
}
