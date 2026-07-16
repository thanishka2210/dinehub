package com.dinehub.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendReservationEmail(String to,
                                     String name,
                                     Long bookingId,
                                     String date,
                                     String time,
                                     int guests) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject("🍽 DineHub - Reservation Confirmed");

        message.setText(

                "Dear " + name + ",\n\n" +

                "Your table has been booked successfully.\n\n" +

                "Reservation Details\n\n" +

                "Booking ID : " + bookingId + "\n" +

                "Date : " + date + "\n" +

                "Time : " + time + "\n" +

                "Guests : " + guests + "\n\n" +

                "We look forward to serving you.\n\n" +

                "Thank you,\n" +

                "DineHub Restaurant"

        );

        mailSender.send(message);
    }

}