package com.example.spay_backend.core.services.model;

import com.example.spay_backend.core.base.AbstractBaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

@Entity
@Setter
@Getter

public class Services extends AbstractBaseEntity {

    @Column(name = "names", nullable = false)
    private String names;

    @Column(name = "price", nullable = false)
    private double price;

    @Column(name = "service_status", nullable = false)
    private Boolean serviceStatus =  true;
}
