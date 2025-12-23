package com.parking.reservationservice.controller;

import com.parking.reservationservice.entity.Reservation;
import com.parking.reservationservice.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*")
public class ReservationController {

    @Autowired
    private ReservationRepository repository;

    @GetMapping
    public List<Reservation> getAllReservations() {
        return repository.findAll();
    }

    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation) {
        // In a real app, we would check spot availability and update it here via
        // inter-service call
        return repository.save(reservation);
    }
}
