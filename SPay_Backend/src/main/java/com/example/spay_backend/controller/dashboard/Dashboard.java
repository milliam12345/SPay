package com.example.spay_backend.controller.dashboard;

import com.example.spay_backend.core.location.service.ILocationService;
import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.payment.service.IPaymentService;
import com.example.spay_backend.core.producer.service.IProducerService;
import com.example.spay_backend.core.services.model.Services;
import com.example.spay_backend.core.services.service.IServicesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/dashboard")
public class Dashboard {

    private final IServicesService servicesService;
    private final IPaymentService paymentService;
    private final IProducerService producerService;
    private final ILocationService locationService;

    @GetMapping("/service")
    public ResponseEntity<?> countServices(){
        try{
            long countService = servicesService.countServicesByActive(Boolean.TRUE);
            return ResponseEntity.ok(countService);
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/producer")
    public ResponseEntity<?> countProducer(){
        try{
            long countProducers = producerService.countAllLocationByState(Boolean.TRUE);
            return ResponseEntity.ok(countProducers);
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/location")
    public ResponseEntity<?> countLocation(){
        try{
            long countLocation = locationService.countAllLocationByState(Boolean.TRUE);
            return ResponseEntity.ok(countLocation);
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @GetMapping("/payment")
    public ResponseEntity<?> countPayment(){
        try{
            double countPayments = paymentService.sumAmountToday(Boolean.TRUE);
            return ResponseEntity.ok(countPayments);
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @GetMapping("/sumSalesByWeek")
    public ResponseEntity<List<Object[]>> sumSalesByWeek() {
        try {
            List<Object[]> saleList = paymentService.sumSalesByWeek(Boolean.TRUE);
            return ResponseEntity.ok(saleList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


}
