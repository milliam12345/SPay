package com.example.spay_backend.controller.report;

import com.example.spay_backend.core.invoice.model.Invoice;
import com.example.spay_backend.core.location.service.ILocationService;
import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.payment.service.IPaymentService;
import com.example.spay_backend.core.producer.service.IProducerService;
import com.example.spay_backend.core.util.payment.EPayment;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/report")
public class ReportController {
    private final IPaymentService paymentService;


    @GetMapping("/serviceReportDate")
    public ResponseEntity<List<Object[]>> findServiceReportDate(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date end) {
        try {
            List<Object[]> reportList = paymentService.findServiceReportDate(start, end, Boolean.TRUE);
            return ResponseEntity.ok(reportList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/producerReportDate")
    public ResponseEntity<List<Object[]>> findProducerReportDate(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date end) {
        try {
            List<Object[]> reportList = paymentService.findProducerReportDate(start, end, Boolean.TRUE);
            return ResponseEntity.ok(reportList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/paymentReportDate")
    public ResponseEntity<List<Payment>> finPaymentReportDate(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date end) {
        try {
            List<Payment> reportList = paymentService.finPaymentReportDate(start, end, Boolean.TRUE);
            return ResponseEntity.ok(reportList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/sumAmountByDateRange")
    public ResponseEntity<?> sumAmountByDateRange(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date end) {
        try {
            double saleList = paymentService.sumAmountByDateRange(start, end, Boolean.TRUE);
            return ResponseEntity.ok(saleList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/sumSalesByDateRange")
    public ResponseEntity<List<Object[]>> sumSalesByDateRange(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date end) {
        try {
            List<Object[]> reportList = paymentService.sumSalesByDateRange(start, end, Boolean.TRUE);
            return ResponseEntity.ok(reportList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }






    @GetMapping("/paymentByState/{paymentState}")
    public ResponseEntity<List<Payment>> getAllPaymentByState(@PathVariable String paymentState) {
        try {
            List<Payment> paymentList = paymentService.findAllByPaymentStatusAndState(EPayment.valueOf(paymentState), Boolean.TRUE);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/paymentByStateAndDate")
    public ResponseEntity<List<Payment>> getAllPaymentByStateAndDataRange(@RequestParam("paymentState") String paymentState, @RequestParam("start") Date start, @RequestParam("end") Date end) {
        try {
            List<Payment> paymentList = paymentService.findAllByStateAndPaymentStatusAndDate(Boolean.TRUE,EPayment.valueOf(paymentState),start,end);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/producerWork/{pId}")
    public ResponseEntity<List<Payment>> getAllPaymentByProducer(@PathVariable String pId) {
        try {
            List<Payment> paymentList = paymentService.findAllByProducer_IdAndState(UUID.fromString(pId), Boolean.TRUE);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/producerWorkWithDateRange")
    public ResponseEntity<List<Payment>> getAllPaymentByProducerWithDataRange(@RequestParam("pId") String pId, @RequestParam("start") Date start, @RequestParam("end") Date end) {
        try {
            List<Payment> paymentList = paymentService.findAllByProducerAndDateAndState(UUID.fromString(pId),start,end,Boolean.TRUE);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/serviceWork/{sId}")
    public ResponseEntity<List<Payment>> getAllPaymentByService(@PathVariable String sId) {
        try {
            List<Payment> paymentList = paymentService.findAllByServices_IdAndState(UUID.fromString(sId), Boolean.TRUE);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/servicesWorkWithDateRange")
    public ResponseEntity<List<Payment>> getAllPaymentByServiceWithDataRange(@RequestParam("sId") String sId, @RequestParam("start") Date start, @RequestParam("end") Date end) {
        try {
            List<Payment> paymentList = paymentService.findAllByServicesAndDateAndState(UUID.fromString(sId),start,end,Boolean.TRUE);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }



}
