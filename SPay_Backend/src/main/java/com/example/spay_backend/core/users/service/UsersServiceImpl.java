package com.example.spay_backend.core.users.service;

import com.example.spay_backend.core.users.model.Users;
import com.example.spay_backend.core.users.repository.IUsersRepository;
import com.example.spay_backend.core.util.location.EDistrictState;
import com.example.spay_backend.core.util.location.EProvinceState;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UsersServiceImpl implements IUsersService {

    private final IUsersRepository usersRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public Users userSave(Users theUser) {

        theUser.setPassword(passwordEncoder.encode(theUser.getPassword()));
        return usersRepository.save(theUser);
    }

    @Override
    public Users userDelete(Users theUser) {
        Users existingUser = findUserById(theUser.getId());
        if(!Objects.isNull(existingUser)){
            existingUser.setActive(Boolean.FALSE);
            return usersRepository.save(existingUser);
        }
        throw new ObjectNotFoundException(Users.class,"USER NOT FOUND");
    }

    @Override
    public Users userUpdate(Users theUser) {
        Users existingUser = findUserById(theUser.getId());
        if(!Objects.isNull(existingUser)){
            existingUser.setNames(theUser.getNames());
            existingUser.setEmail(theUser.getEmail());
            existingUser.setRole(theUser.getRole());
            existingUser.setPhoneNumber(theUser.getPhoneNumber());
            existingUser.setLocation(theUser.getLocation());
            if (theUser.getPassword() != null &&  !theUser.getPassword().isEmpty()) {
                existingUser.setPassword(passwordEncoder.encode(theUser.getPassword()));
            }
            return usersRepository.save(existingUser);
        }
        throw new ObjectNotFoundException(Users.class,"USER NOT FOUND");
    }

    @Override
    public Users findUserById(UUID theUserId) {
        Users theUser = usersRepository.findByIdAndActive(theUserId, Boolean.TRUE)
                .orElseThrow( () -> new ObjectNotFoundException(Users.class, "USER NOT FOUND"));
        return theUser;
    }

    @Override
    public List<Users> findAllUsersByState(Boolean state) {
        return usersRepository.findAllByActive(Boolean.TRUE);
    }

    @Override
    public Users findUserByEmailAndState(String theEmail, Boolean state) {
        Users theUser = usersRepository.findUsersByEmailAndActive(theEmail, Boolean.TRUE)
                .orElseThrow( () -> new ObjectNotFoundException(Users.class, "USER NOT FOUND"));
        return theUser;
    }

    @Override
    public List<Users> findAllByLocation_ProvinceStateAnState(EProvinceState provinceState, Boolean active ) {
        return usersRepository.findAllByLocation_ProvinceStateAndActive(provinceState, active);
    }

    @Override
    public List<Users> findAllByLocation_DistrictStateAndState(EDistrictState districtState, Boolean active) {
        return usersRepository.findAllByLocation_DistrictStateAndActive(districtState, active);
    }
}
