package com.appointment.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;
import java.util.List;

@Entity
@Table(name = "doctors")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String specialization;
    private String department;
    private String email;
    private String phone;

    // Available days: e.g. "MON,TUE,WED,THU,FRI"
    private String availableDays;

    private LocalTime startTime;
    private LocalTime endTime;

    // Max appointments per day
    private int maxAppointmentsPerDay = 20;

    private boolean active = true;
}
