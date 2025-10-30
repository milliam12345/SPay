package com.example.spay_backend.core.users.dto;

import com.example.spay_backend.core.base.AbstractCommonEntityDto;
import com.example.spay_backend.core.location.model.Location;
import com.example.spay_backend.core.util.role.ERole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDto extends AbstractCommonEntityDto {
    private String names;
    @Email(message = "Invalid Email Format")
    private String email;
    @NotBlank(message = "Password is required")
    private String password;
    private String phoneNumber;
    private ERole role;
    private Location location;
}
