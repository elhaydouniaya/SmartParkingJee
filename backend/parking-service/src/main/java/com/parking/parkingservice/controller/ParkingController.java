package com.parking.parkingservice.controller;

import com.parking.parkingservice.entity.ParkingSpot;
import com.parking.parkingservice.repository.ParkingSpotRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parking")
@CrossOrigin(origins = "*")
public class ParkingController {

    @Autowired
    private ParkingSpotRepository repository;

    @GetMapping
    public List<ParkingSpot> getAllSpots() {
        return repository.findAll();
    }

    @GetMapping("/available")
    public List<ParkingSpot> getAvailableSpots() {
        return repository.findByIsAvailableTrue();
    }

    @GetMapping("/{id}")
    public ParkingSpot getSpotById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PostMapping
    public ParkingSpot createSpot(@RequestBody ParkingSpot spot) {
        return repository.save(spot);
    }

    @PutMapping("/{id}/availability")
    public ParkingSpot updateAvailability(@PathVariable Long id, @RequestParam boolean available) {
        ParkingSpot spot = repository.findById(id).orElseThrow();
        spot.setAvailable(available);
        return repository.save(spot);
    }
}
