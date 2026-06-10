package com.appointment.repository;

import com.appointment.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Get all appointments for a specific doctor on a given date
    List<Appointment> findByDoctorNameAndAppointmentDate(String doctorName, LocalDate date);

    // Get all appointments for a patient by email
    List<Appointment> findByPatientEmail(String email);

    // Check if a slot is already booked
    boolean existsByDoctorNameAndAppointmentDateAndAppointmentTime(
            String doctorName, LocalDate date, LocalTime time);

    // Get appointments by status
    List<Appointment> findByStatus(Appointment.Status status);

    // Get appointments by date range
    List<Appointment> findByAppointmentDateBetween(LocalDate start, LocalDate end);

    // Count appointments per doctor per day (for max-limit enforcement)
    long countByDoctorNameAndAppointmentDate(String doctorName, LocalDate date);

    // Analytics: count by department
    @Query("SELECT a.department, COUNT(a) FROM Appointment a GROUP BY a.department")
    List<Object[]> countByDepartment();

    // Analytics: count by status
    @Query("SELECT a.status, COUNT(a) FROM Appointment a GROUP BY a.status")
    List<Object[]> countByStatus();
}
