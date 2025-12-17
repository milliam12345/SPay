package com.example.spay_backend.controller.users;

import com.example.spay_backend.core.users.model.Users;
import com.example.spay_backend.core.users.service.IUsersService;
import com.example.spay_backend.core.users.service.UserDetailsImpl;
import com.example.spay_backend.core.util.location.EDistrictState;
import com.example.spay_backend.core.util.location.EProvinceState;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;
import java.util.UUID;
import org.springframework.security.core.Authentication;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/users")
public class UserController {

    public final IUsersService usersService;

    @GetMapping("/all")
    public ResponseEntity<List<Users>> getAllUsers() {
        try{
            List<Users>  usersList = usersService.findAllUsersByState(Boolean.TRUE);
            return ResponseEntity.ok(usersList);
        }catch (Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUsers(@RequestBody Users  theUsers){
        try{
            //Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
           // Object principal = authentication.getPrincipal();

           // if(principal instanceof UserDetailsImpl userDetails) {
               // boolean isAdmin = authentication.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

                if (!Objects.isNull(theUsers)) {
                    Users userSave = usersService.userSave(theUsers);
                    return ResponseEntity.ok(userSave);
                } else {
                    return ResponseEntity.badRequest().body("Invalid Users Data");
                }
            //}else {
                //return ResponseEntity.badRequest().body("FORBIDDEN");
           // }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateUsers(@PathVariable String id, @RequestBody Users theUsers){
        try{
            Users existUsers = usersService.findUserById(UUID.fromString(id));
            if(!Objects.isNull(existUsers)){
                theUsers.setId(UUID.fromString(id));
                Users updatedUsers = usersService.userUpdate(theUsers);
                return ResponseEntity.ok(updatedUsers);
            }else{
                return ResponseEntity.badRequest().body("USERS NOT FOUND");

            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUsers(@PathVariable String id){
        try{
            Users existUsers = usersService.findUserById(UUID.fromString(id));
            if(!Objects.isNull(existUsers)){
                usersService.userDelete(existUsers);
                return ResponseEntity.ok("Delete Successfully");
            }else{
                return ResponseEntity.badRequest().body("Invalid USERS ID");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> getUsers(@PathVariable String id){
        try{
            Users theUsers = usersService.findUserById(UUID.fromString(id));
            if(!Objects.isNull(theUsers)){
                return ResponseEntity.ok(theUsers);
            }else{
                return ResponseEntity.badRequest().body("USERS NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @GetMapping("/province/{province}")
    public ResponseEntity<?> getUsersByProvince(@PathVariable String province){
        try{
            List<Users> theUsersList = usersService.findAllByLocation_ProvinceStateAnState(EProvinceState.valueOf(province), Boolean.TRUE);
            if(!Objects.isNull(theUsersList)){
                return ResponseEntity.ok(theUsersList);
            }else{
                return ResponseEntity.badRequest().body("USERS NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/district/{district}")
    public ResponseEntity<?> getUsersByDistrict(@PathVariable String district){
        try{
            List<Users> theUsersList = usersService.findAllByLocation_DistrictStateAndState(EDistrictState.valueOf(district), Boolean.TRUE);
            if(!Objects.isNull(theUsersList)){
                return ResponseEntity.ok(theUsersList);
            }else{
                return ResponseEntity.badRequest().body("USERS NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

}
