package com.example.spay_backend.controller.auth;

import com.example.spay_backend.config.JwtProvider;
import com.example.spay_backend.core.users.dto.UserDto;
import com.example.spay_backend.core.users.model.Users;
import com.example.spay_backend.core.users.repository.IUsersRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final IUsersRepository usersRepository;
    private final JwtProvider jwtProvider;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<UserDto> login(@Valid @RequestBody UserDto loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getEmail(), loginRequest.getPassword()
                    )
            );

            Users user = usersRepository.findUsersByEmailAndActive(
                    loginRequest.getEmail(), Boolean.TRUE
            ).orElseThrow(() -> new RuntimeException("User not found"));


            String token = jwtProvider.generateToken(authentication);


            UserDto response = new UserDto();
            response.setId(user.getId());
            response.setEmail(user.getEmail());
            response.setRole(user.getRole());
            response.setNames(user.getNames());
            response.setPhoneNumber(user.getPhoneNumber());
            response.setToken(token);
            response.setMessage("Login successful");

            return ResponseEntity.ok(response);

        } catch (Exception ex) {
            UserDto errorResponse = new UserDto();
            errorResponse.setEmail(loginRequest.getEmail());
            errorResponse.setMessage("Invalid credentials: " + ex.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            HttpServletRequest request, HttpServletResponse response) {
        try {
            request.getSession().invalidate();
            return ResponseEntity.ok("Logged out successfully");
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Logout failed: " + ex.getMessage());
        }
    }
}
