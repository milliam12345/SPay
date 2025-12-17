package com.example.spay_backend.controller.payment;

import com.example.spay_backend.core.invoice.model.Invoice;
import com.example.spay_backend.core.invoice.service.IInvoiceService;
import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.payment.service.IPaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/payment")
public class PaymentController {


    public final IPaymentService paymentService;
    public final IInvoiceService invoiceService;

    @GetMapping("/all")
    public ResponseEntity<Page<Payment>> getAllPayment(Pageable pageable) {
        try {
            Page<Payment> paymentList = paymentService.findPaymentByActive(Boolean.TRUE, pageable);
            return ResponseEntity.ok(paymentList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/invoices")
    public ResponseEntity<List<Invoice>> getAllInvoices() {
        try {
            List<Invoice> invoiceList = invoiceService.findAllInvoicesByState(Boolean.TRUE);
            return ResponseEntity.ok(invoiceList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerPayment(@RequestBody Payment thePayment) {
        try {
            if (!Objects.isNull(thePayment)) {
                Payment paymentRegister = paymentService.paymentSave(thePayment);
                return ResponseEntity.ok(paymentRegister);
            } else {
                return ResponseEntity.badRequest().body("Invalid Payment Data");
            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updatePayment(@PathVariable String id, @RequestBody Payment thePayment) {
        try {
            Payment existPayment = paymentService.findPaymentByIdAndActive(UUID.fromString(id), Boolean.TRUE);
            if (!Objects.isNull(existPayment)) {
                thePayment.setId(UUID.fromString(id));
                Payment updatedPayment = paymentService.paymentUpdate(thePayment);
                return ResponseEntity.ok(updatedPayment);
            } else {
                return ResponseEntity.badRequest().body("PAYMENT  NOT FOUND");

            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deletePayment(@PathVariable String id) {
        try {
            Payment existPayment = paymentService.findPaymentByIdAndActive(UUID.fromString(id), Boolean.TRUE);
            if (!Objects.isNull(existPayment)) {
                paymentService.paymentDelete(existPayment);
                return ResponseEntity.ok("Delete Successfully");
            } else {
                return ResponseEntity.badRequest().body("Invalid PAYMENT ID");
            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> getPayment(@PathVariable String id) {
        try {
            Payment thePayment = paymentService.findPaymentByIdAndActive(UUID.fromString(id), Boolean.TRUE);
            if (!Objects.isNull(thePayment)) {
                return ResponseEntity.ok(thePayment);
            } else {
                return ResponseEntity.badRequest().body("PAYMENT NOT FOUND");
            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/invoice/{id}")
    public ResponseEntity<?> getInvoiceOfPayment(@PathVariable String id) {
        try {
            Invoice theInvoice = invoiceService.findInvoiceByIdAndActive(UUID.fromString(id), Boolean.TRUE);
            if (!Objects.isNull(theInvoice)) {
                return ResponseEntity.ok(theInvoice);
            } else {
                return ResponseEntity.badRequest().body("INVOICE NOT FOUND");
            }
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }
}