package com.example.spay_backend.core.producer.service;

import com.example.spay_backend.core.producer.model.Producer;
import com.example.spay_backend.core.producer.repository.IProducerRepository;
import com.example.spay_backend.core.services.model.Services;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProducerServiceImpl implements IProducerService {

    private final IProducerRepository producerRepository;

    @Override
    public Producer producerSave(Producer theProducer){
        return producerRepository.save(theProducer);
    }

    @Override
    public Producer producerUpdate(Producer theProducer) {
        Producer foundExitProducer = findProducerById(theProducer.getId());
        if(!Objects.isNull(foundExitProducer)){
            foundExitProducer.setNames(theProducer.getNames());
            foundExitProducer.setEmail(theProducer.getEmail());
            foundExitProducer.setPhoneNumber(theProducer.getPhoneNumber());
            foundExitProducer.setServices(theProducer.getServices());
            return producerRepository.save(foundExitProducer);
        }
        throw new ObjectNotFoundException(Producer.class,"Producer Not Found");
    }

    @Override
    public Producer producerDelete(Producer theProducer) {
        Producer foundExitProducer = findProducerById(theProducer.getId());
        if(!Objects.isNull(foundExitProducer)){
            foundExitProducer.setActive(Boolean.FALSE);
            return producerRepository.save(foundExitProducer);
        }
        throw new ObjectNotFoundException(Producer.class,"Producer Not Found");
    }


    @Override
    public  Producer findProducerById(UUID theProducerId) {
        Producer theProducer = producerRepository.findProducerByIdAndActive(theProducerId,Boolean.TRUE)
                .orElseThrow( ()  -> new ObjectNotFoundException(Producer.class,"Producer Not Found"));
        return theProducer;
    }

    @Override
    public List<Producer> findAllProducers(Boolean state) {
        return producerRepository.findAllByActive(Boolean.TRUE);
    }

    @Override
    public List<Services> findAllServiceProducer(UUID ProducerId, Boolean state) {
        return producerRepository.findAllServicesForProducer(ProducerId,Boolean.TRUE);
    }

    @Override
    public long countAllLocationByState(Boolean state) {
        return  producerRepository.countAllByActive(state);
    }


}
