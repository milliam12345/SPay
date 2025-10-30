package com.example.spay_backend.core.services.service;

import com.example.spay_backend.core.services.model.Services;

import java.util.List;
import java.util.UUID;

public interface IServicesService {
    Services serviceSave(Services theServices);
    Services serviceUpdate(Services theServices);
    Services serviceDelete(Services theServices);
    long countServicesByActive(Boolean active);
    Services findServicesByIdAndActive(UUID theId, Boolean active);
    List<Services> findAllServicesByActive(Boolean active);
}
