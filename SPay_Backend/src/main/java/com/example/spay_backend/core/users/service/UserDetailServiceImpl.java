package com.example.spay_backend.core.users.service;

import com.example.spay_backend.core.users.model.Users;
import com.example.spay_backend.core.users.repository.IUsersRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor

public class UserDetailServiceImpl  implements UserDetailsService {

    private final IUsersRepository usersRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Users user = usersRepository.findUsersByEmailAndActive(email, Boolean.TRUE)
                .orElseThrow(() -> new UsernameNotFoundException("USER NOT FOUND " + email));

        SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + user.getRole().name());

        return new UserDetailsImpl(
                user.getEmail(),
                user.getPassword(),
                Collections.singletonList(authority),
                user.getId()
        );
    }
}