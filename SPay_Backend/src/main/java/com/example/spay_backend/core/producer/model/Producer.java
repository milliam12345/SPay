package com.example.spay_backend.core.producer.model;

import com.example.spay_backend.core.base.AbstractBaseEntity;
import com.example.spay_backend.core.services.model.Services;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Entity
public class Producer extends AbstractBaseEntity {
    @Column(name = "names", nullable = false)
    private String names;

    @Column(name = "email", nullable = false)
    private String email;

    @Column(name = "phoneNumber", nullable = false)
    private String phoneNumber;

    @ManyToMany
    @JoinTable(
            name = "producer_service",
            joinColumns = @JoinColumn(name = "producer_id"),
            inverseJoinColumns = @JoinColumn(name = "service_id")
    )
    private List<Services> services;
}
