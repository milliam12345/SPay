package com.example.spay_backend.core.invoice.model;

import com.example.spay_backend.core.base.AbstractBaseEntity;
import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.producer.model.Producer;
import com.example.spay_backend.core.services.model.Services;
import com.example.spay_backend.core.util.payment.EPayment;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Invoice extends AbstractBaseEntity {

    @OneToOne
    @JoinColumn(name = "payment_id")
    private Payment payment;

    @Column(name = "invoice_number")
    private String invoiceNumber;

}
