package com.example.spay_backend.controller.location;

import com.example.spay_backend.core.location.model.Location;
import com.example.spay_backend.core.location.service.ILocationService;
import com.example.spay_backend.core.util.location.EDistrictState;
import com.example.spay_backend.core.util.location.EProvinceState;
import com.example.spay_backend.core.util.location.ESectorState;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/location")
public class LocationController {

    private final ILocationService locationService;

    @GetMapping("/all")
    public ResponseEntity<List<Location>> getAllLocations() {
        try{
            List<Location> locationList = locationService.findAllLocationByState(Boolean.TRUE);
            return ResponseEntity.ok(locationList);
        }catch (Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerLocation(@RequestBody Location theLocation){
        try{
            if(!Objects.isNull(theLocation)){
                Location location = locationService.locationSave(theLocation);
                return ResponseEntity.ok(location);
                //return ResponseEntity.ok(location + "\n Insert Successfully");
            }else{
                return ResponseEntity.badRequest().body("Invalid Location Data");

            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateLocation(@PathVariable String id, @RequestBody Location theLocation){
        try{
            Location existLocation = locationService.findLocationById(UUID.fromString(id));
            if(!Objects.isNull(existLocation)){
                theLocation.setId(UUID.fromString(id));
                Location updatedLocation = locationService.locationUpdate(theLocation);
                return ResponseEntity.ok(updatedLocation);
            }else{
                return ResponseEntity.badRequest().body("LOCATION NOT FOUND");

            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteLocations(@PathVariable String id){
        try{
            Location existLocation = locationService.findLocationById(UUID.fromString(id));
            if(!Objects.isNull(existLocation)){
                locationService.locationDelete(existLocation);
                return ResponseEntity.ok("Delete Successfully");
            }else{
                return ResponseEntity.badRequest().body("Invalid Location ID");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> getLocations(@PathVariable String id){
        try{
            Location theLocation = locationService.findLocationById(UUID.fromString(id));
            if(!Objects.isNull(theLocation)){
                return ResponseEntity.ok(theLocation);
            }else{
                return ResponseEntity.badRequest().body("Location NOT FOUND");
            }
        }catch (Exception ex){
            return ResponseEntity.badRequest().body(" Error: " + ex.getMessage());
        }
    }


    @GetMapping("/districts-by-province")
    @ResponseBody
    public List<EDistrictState> getDistrictsByProvince(@RequestParam EProvinceState province) {
        return Arrays.stream(EDistrictState.values())
                .filter(d -> d.getProvince() == province)
                .collect(Collectors.toList());
    }


    @GetMapping("/sector-by-district")
    @ResponseBody
    public List<ESectorState> getSectorByDistrict(@RequestParam EDistrictState district) {
        return Arrays.stream(ESectorState.values())
                .filter(d -> d.getDistrict() == district)
                .collect(Collectors.toList());
    }


}
