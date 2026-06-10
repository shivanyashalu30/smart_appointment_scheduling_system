package com.appointment.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "appointments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Patient name is required")
    private String patientName;

    @Email(message = "Valid email required")
    @NotBlank(message = "Email is required")
    private String patientEmail;

    private String patientPhone;

    @NotBlank(message = "Doctor name is required")
    private String doctorName;

    @NotBlank(message = "Department is required")
    private String department;

    @NotNull(message = "Date is required")
    private LocalDate appointmentDate;

    @NotNull(message = "Time is required")
    private LocalTime appointmentTime;

    private String reason;

    // PRIORITY: LOW, MEDIUM, HIGH, EMERGENCY
    @Enumerated(EnumType.STRING)
    private Priority priority = Priority.MEDIUM;

    // STATUS: PENDING, CONFIRMED, CANCELLED, COMPLETED
    @Enumerated(EnumType.STRING)
    private Status status = Status.PENDING;

    private String notes;

    public enum Priority {
        LOW, MEDIUM, HIGH, EMERGENCY
    }

    public enum Status {
        PENDING, CONFIRMED, CANCELLED, COMPLETED
    }
}
