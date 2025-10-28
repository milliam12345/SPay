package com.example.spay_backend.controller.service;

import com.example.spay_backend.core.services.model.Services;
import com.example.spay_backend.core.services.service.IServicesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/services")
public class ServiceController {

    public final IServicesService servicesService;

    @GetMapping("/all")
    public ResponseEntity<List<Services>> getAllServices() {
        try{
            List<Services>  servicesList = servicesService.findAllServicesByActive(Boolean.TRUE);
            return ResponseEntity.ok(servicesList);
        }catch (Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerServices(@RequestBody Services  theServices){
        try{
            if(!Objects.isNull(theServices)){
                Services serviceRegister  = servicesService.serviceSave(theServices);
                return ResponseEntity.ok(serviceRegister);
            }else{
                return ResponseEntity.badRequest().body("Invalid Services Data");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateServices(@PathVariable String id, @RequestBody Services theServices){
        try{
            Services existServices = servicesService.findServicesByIdAndActive(UUID.fromString(id),Boolean.TRUE);
            if(!Objects.isNull(existServices)){
                theServices.setId(UUID.fromString(id));
                Services updatedServices = servicesService.serviceUpdate(theServices);
                return ResponseEntity.ok(updatedServices);
            }else{
                return ResponseEntity.badRequest().body("SERVICES NOT FOUND");

            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteServices(@PathVariable String id){
        try{
            Services existServices = servicesService.findServicesByIdAndActive(UUID.fromString(id),Boolean.TRUE);
            if(!Objects.isNull(existServices)){
                servicesService.serviceDelete(existServices);
                return ResponseEntity.ok("Delete Successfully");
            }else{
                return ResponseEntity.badRequest().body("Invalid SERVICES ID");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> getServices(@PathVariable String id){
        try{
            Services theServices = servicesService.findServicesByIdAndActive(UUID.fromString(id),Boolean.TRUE);
            if(!Objects.isNull(theServices)){
                return ResponseEntity.ok(theServices);
            }else{
                return ResponseEntity.badRequest().body("SERVICES NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

}
