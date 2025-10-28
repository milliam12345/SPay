package com.example.spay_backend.core.users.service;

import com.example.spay_backend.core.users.model.Users;
import com.example.spay_backend.core.util.location.EDistrictState;
import com.example.spay_backend.core.util.location.EProvinceState;
import org.apache.catalina.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Sort;

import java.awt.print.Pageable;
import java.util.List;
import java.util.UUID;

public interface IUsersService {
    Users userSave(Users theUser);
    Users userDelete(Users theUser);
    Users userUpdate(Users theUser);
    Users findUserById(UUID theUserId);
    List<Users>findAllUsersByState(Boolean state);
    Users findUserByEmailAndState(String theEmail, Boolean state);
    List<Users> findAllByLocation_ProvinceStateAnState(EProvinceState provinceState, Boolean active);
    List<Users> findAllByLocation_DistrictStateAndState(EDistrictState districtState, Boolean active);

}
