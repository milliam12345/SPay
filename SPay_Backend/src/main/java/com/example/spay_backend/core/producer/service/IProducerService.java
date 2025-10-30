package com.example.spay_backend.core.producer.service;

import com.example.spay_backend.core.producer.model.Producer;
import com.example.spay_backend.core.services.model.Services;

import java.util.List;
import java.util.UUID;

public interface IProducerService {
    Producer producerSave(Producer theProducer);
    Producer producerUpdate(Producer theProducer);
    Producer producerDelete(Producer theProducer);
    Producer findProducerById(UUID theProducerId);
    List<Producer>findAllProducers(Boolean state);
    List<Services>findAllServiceProducer(UUID ProducerId,Boolean state);
    long countAllLocationByState(Boolean state);
}
