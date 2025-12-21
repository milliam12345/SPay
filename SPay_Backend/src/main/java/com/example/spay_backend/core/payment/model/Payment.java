package com.example.spay_backend.core.payment.model;

import com.example.spay_backend.core.base.AbstractBaseEntity;
import com.example.spay_backend.core.producer.model.Producer;
import com.example.spay_backend.core.services.model.Services;
import com.example.spay_backend.core.util.payment.EPayment;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.Date;

@Entity
@Getter
@Setter

public class Payment extends AbstractBaseEntity {

    @Column(name = "client_names")
    private String clientName;

    @Column(name = "client_phone")
    private String clientPhoneNumber;

    @ManyToOne
    @JoinColumn(name = "producer_id")
    private Producer producer;

    @ManyToOne
    @JoinColumn(name = "service_id")
    private Services services;

    @Column(name = "nbrService")
    private int  nbrService;

    @Column(name = "amount")
    private Double amount;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status")
    private EPayment paymentStatus;

    @Column(name = "payment_date", nullable = false, columnDefinition = "Date")
    @Temporal(TemporalType.DATE)
    private Date paymentDate;

}
