package com.dinehub.controller;

import com.dinehub.model.Reservation;
import com.dinehub.repository.ReservationRepository;
import com.dinehub.service.EmailService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reservation")
public class ReservationController {

    @Autowired
    private ReservationRepository resRepo;

    @Autowired
    private EmailService emailService;

    @PostMapping("/book")
    public Map<String, Object> book(@RequestBody Reservation r) {

        // Save reservation
        resRepo.save(r);

        // Send confirmation email
        emailService.sendReservationEmail(
                r.getEmail(),
                r.getName(),
                r.getId(),
                r.getDate(),
                r.getTime(),
                r.getGuests()
        );

        Map<String, Object> res = new HashMap<>();

        res.put("success", true);
        res.put("message", "Table booked successfully!");
        res.put("id", r.getId());

        return res;
    }
}