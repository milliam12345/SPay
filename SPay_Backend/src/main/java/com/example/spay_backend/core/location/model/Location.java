package com.example.spay_backend.core.location.model;

import com.example.spay_backend.core.base.AbstractBaseEntity;
import com.example.spay_backend.core.util.location.EDistrictState;
import com.example.spay_backend.core.util.location.EProvinceState;
import com.example.spay_backend.core.util.location.ESectorState;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class Location  extends AbstractBaseEntity {

    @Enumerated(EnumType.STRING)
    @Column(name = "province")
    private EProvinceState provinceState;

    @Column(name = "district")
    private EDistrictState districtState;

    @Column(name = "sector")
    private ESectorState sectorState;

    @Column(name = "cell")
    private String cell;

    @Column(name = "village")
    private String village;

}
