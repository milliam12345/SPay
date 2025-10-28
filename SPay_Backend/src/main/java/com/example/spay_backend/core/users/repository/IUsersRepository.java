package com.example.spay_backend.core.users.repository;

import com.example.spay_backend.core.users.model.Users;
import com.example.spay_backend.core.util.location.EDistrictState;
import com.example.spay_backend.core.util.location.EProvinceState;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.awt.print.Pageable;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IUsersRepository extends JpaRepository<Users, UUID> {
    Optional<Users> findByIdAndActive(UUID theId, Boolean theActive);
    Boolean  existsByEmailAndActive(String email, Boolean active);
    Optional<Users> findUsersByEmailAndActive(String email, Boolean active);
    List<Users> findAllByActive(Boolean active);
    List<Users> findAllByLocation_ProvinceStateAndActive(EProvinceState provinceState, Boolean active);
    List<Users> findAllByLocation_DistrictStateAndActive(EDistrictState districtState, Boolean active);
}
