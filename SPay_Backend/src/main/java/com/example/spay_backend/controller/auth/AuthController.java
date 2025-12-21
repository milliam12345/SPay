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
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import java.util.Optional;
import java.util.Random;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final IUsersRepository usersRepository;
    private final JwtProvider jwtProvider;
    private final PasswordEncoder passwordEncoder;
    private final JavaMailSender mailSender;
    private final java.util.Map<String, String> otpStorage = new java.util.concurrent.ConcurrentHashMap<>();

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


            String otp = String.format("%06d", new Random().nextInt(999999));
            otpStorage.put(loginRequest.getEmail(), otp);

            System.out.println("Login OTP for " + loginRequest.getEmail() + ": " + otp);
            SimpleMailMessage mailMessage = new SimpleMailMessage();
            mailMessage.setTo(loginRequest.getEmail());
            mailMessage.setSubject("SPAY Login OTP");
            mailMessage.setText("Your OTP for login is " + otp + "\n It will expire in 10 minutes");
            mailSender.send(mailMessage);

            UserDto response = new UserDto();
            response.setEmail(loginRequest.getEmail());
            response.setMessage("OTP sent to your email for verification");
            return ResponseEntity.ok(response);
        } catch (Exception ex) {
            UserDto errorResponse = new UserDto();
            errorResponse.setEmail(loginRequest.getEmail());
            errorResponse.setMessage("Invalid credentials");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }
    }

    @PostMapping("/verify-login")
    public ResponseEntity<UserDto> verifyLoginOtp(@Valid @RequestBody UserDto verifyRequest) {
        String email = verifyRequest.getEmail();
        String otp = verifyRequest.getOtp();

        String storedOtp = otpStorage.get(email);
        if (storedOtp == null || !storedOtp.equals(otp)) {
            UserDto errorResponse = new UserDto();
            errorResponse.setEmail(email);
            errorResponse.setMessage("Invalid or Expired OTP");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }


        Users user = usersRepository.findUsersByEmailAndActive(email, Boolean.TRUE)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Authentication authentication = new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword());
        String token = jwtProvider.generateToken(authentication);


        otpStorage.remove(email);

        UserDto response = new UserDto();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setNames(user.getNames());
        response.setPhoneNumber(user.getPhoneNumber());
        response.setToken(token);
        response.setMessage("Login successful");
        return ResponseEntity.ok(response);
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

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody UserDto forgotPasswordRequest) {
        Optional<Users> userOpt = usersRepository.findUsersByEmailAndActive(forgotPasswordRequest.getEmail(), Boolean.TRUE);
        if(userOpt.isEmpty()){
            UserDto errorResponse = new UserDto();
            errorResponse.setEmail(forgotPasswordRequest.getEmail());
            errorResponse.setMessage("User not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
        }

        String otp = String.format("%06d", new Random().nextInt(999999));
        otpStorage.put(forgotPasswordRequest.getEmail(), otp);

        System.out.println("OTP for " + forgotPasswordRequest.getEmail());
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo(forgotPasswordRequest.getEmail());
        mailMessage.setSubject("SPAY OTP for Reset Password");
        mailMessage.setText("Your OTP is "+otp+"\n It will expire in 10 minute");
        mailSender.send(mailMessage);

        UserDto response = new UserDto();
        response.setEmail(forgotPasswordRequest.getEmail());
        response.setMessage("OTP has been sent to " + forgotPasswordRequest.getEmail());
        return ResponseEntity.ok(response);
    }

    /*
    @PostMapping("/reset-password")
    public ResponseEntity<UserDto> resetPassword(@RequestBody UserDto resetRequest) {
        String email = resetRequest.getEmail();
        String newPassword = resetRequest.getPassword();
        String otp = resetRequest.getOtp();
        String storeOtp = otpStorage.get(email);
        if(storeOtp == null || !storeOtp.equals(otp)) {
            UserDto errorResponse = new UserDto();
            errorResponse.setEmail(email);
            errorResponse.setMessage("Invalid or Expired OTP");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }
        Users user = usersRepository.findUsersByEmailAndActive(email, Boolean.TRUE).orElseThrow(() -> new RuntimeException("User not found") );
        user.setPassword(passwordEncoder.encode(newPassword));
        usersRepository.save(user);
        otpStorage.remove(email);
        UserDto response = new UserDto();
        response.setEmail(email);
        response.setMessage("Reset Password successful");
        return ResponseEntity.ok(response);
    }

     */

    @PostMapping("/verify-resetPassword")
    public ResponseEntity<UserDto> verifyResetOtp(@RequestBody UserDto request) {

        String email = request.getEmail();
        String otp = request.getOtp();

        String storedOtp = otpStorage.get(email);

        if (storedOtp == null || !storedOtp.equals(otp)) {
            UserDto response = new UserDto();
            response.setEmail(email);
            response.setMessage("Invalid or Expired OTP");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }

        UserDto response = new UserDto();
        response.setEmail(email);
        response.setMessage("OTP verified successfully");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<UserDto> resetPassword(@RequestBody UserDto request) {

        String email = request.getEmail();
        String newPassword = request.getPassword();

        Users user = usersRepository
                .findUsersByEmailAndActive(email, Boolean.TRUE)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setPassword(passwordEncoder.encode(newPassword));
        usersRepository.save(user);

        otpStorage.remove(email);

        UserDto response = new UserDto();
        response.setEmail(email);
        response.setMessage("Password reset successful");
        return ResponseEntity.ok(response);
    }


}