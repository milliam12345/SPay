package com.example.spay_backend.controller.producers;

import com.example.spay_backend.core.producer.model.Producer;
import com.example.spay_backend.core.producer.service.IProducerService;
import com.example.spay_backend.core.services.model.Services;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/producer")
public class ProducerController {
    public final IProducerService producerService;
    @GetMapping("/all")
    public ResponseEntity<List<Producer>>getAllProducers(){
        try{
            List<Producer> ProducerList = producerService.findAllProducers(Boolean.TRUE);
            return ResponseEntity.ok().body(ProducerList);
        }catch(Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    @PostMapping("/register")
    public ResponseEntity<?> registerProducer(@RequestBody Producer theProducer) {
        try {
            if (!Objects.isNull(theProducer)) {
                Producer producerSave = producerService.producerSave(theProducer);
                return ResponseEntity.ok(producerSave);
            } else {
                return ResponseEntity.badRequest().body("Invalid Producer Data");
            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateProducer(@PathVariable String id, @RequestBody Producer theProducer) {
        try {
            Producer existProducer = producerService.findProducerById(UUID.fromString(id));
            if (!Objects.isNull(existProducer)) {
                theProducer.setId(UUID.fromString(id));
                Producer updatedProducer = producerService.producerUpdate(theProducer);
                return ResponseEntity.ok(updatedProducer);
            } else {
                return ResponseEntity.badRequest().body("PRODUCER NOT FOUND");

            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteProducer(@PathVariable String id){
        try{
            Producer existProducer = producerService.findProducerById(UUID.fromString(id));
            if(!Objects.isNull(existProducer)){
                producerService.producerDelete(existProducer);
                return ResponseEntity.ok("Delete Successfully");
            }else{
                return ResponseEntity.badRequest().body("Invalid Producer ID");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }
    @GetMapping("/{id}")
    public ResponseEntity<?> getProducer(@PathVariable String id){
        try{
            Producer theProducer = producerService.findProducerById(UUID.fromString(id));
            if(!Objects.isNull(theProducer)){
                return ResponseEntity.ok(theProducer);
            }else{
                return ResponseEntity.badRequest().body("PRODUCER NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }
    @GetMapping("/service/{pId}")
    public ResponseEntity<?> getProducerByServiceProducer(@PathVariable String pId){
        try{
            List<Services> theProducerServiceList = producerService.findAllServiceProducer(UUID.fromString(pId),Boolean.TRUE);
            if(!Objects.isNull(theProducerServiceList)){
                return ResponseEntity.ok(theProducerServiceList);
            }else{
                return ResponseEntity.badRequest().body("PRODUCER SERVICE NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


}

