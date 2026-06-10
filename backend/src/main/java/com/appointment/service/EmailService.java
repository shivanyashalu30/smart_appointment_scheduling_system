package com.appointment.service;

import com.appointment.model.Appointment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendConfirmationEmail(Appointment appointment) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(appointment.getPatientEmail());
            message.setSubject("Appointment Confirmed – " + appointment.getDoctorName());
            message.setText(
                "Dear " + appointment.getPatientName() + ",\n\n" +
                "Your appointment has been confirmed.\n\n" +
                "Details:\n" +
                "  Doctor     : " + appointment.getDoctorName() + "\n" +
                "  Department : " + appointment.getDepartment() + "\n" +
                "  Date       : " + appointment.getAppointmentDate() + "\n" +
                "  Time       : " + appointment.getAppointmentTime() + "\n" +
                "  Priority   : " + appointment.getPriority() + "\n\n" +
                "Please arrive 10 minutes before your scheduled time.\n\n" +
                "Smart Appointment System"
            );
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Email sending failed: " + e.getMessage());
            // Log but don't crash the booking flow
        }
    }

    public void sendCancellationEmail(Appointment appointment) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(appointment.getPatientEmail());
            message.setSubject("Appointment Cancelled");
            message.setText(
                "Dear " + appointment.getPatientName() + ",\n\n" +
                "Your appointment on " + appointment.getAppointmentDate() +
                " at " + appointment.getAppointmentTime() +
                " with Dr. " + appointment.getDoctorName() +
                " has been cancelled.\n\n" +
                "Please rebook if needed.\n\n" +
                "Smart Appointment System"
            );
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Email sending failed: " + e.getMessage());
        }
    }
}
