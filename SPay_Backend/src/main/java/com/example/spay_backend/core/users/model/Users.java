package com.example.spay_backend.core.users.model;

import com.example.spay_backend.core.base.AbstractBaseEntity;
import com.example.spay_backend.core.location.model.Location;
import com.example.spay_backend.core.util.role.ERole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Setter
@Getter
public class Users extends AbstractBaseEntity {
    @Column(name = "names", nullable = false)
    private String names;

    @Column(name = "password", nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false)
    private ERole role;

    @Column(name = "email", nullable = false)
    private String email;

    @Column(name = "phoneNumber", nullable = false)
    private String phoneNumber;

    @ManyToOne
    @JoinColumn ( name = "location_id")
    private Location location;
}
