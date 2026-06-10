package com.appointment.service;

import com.appointment.model.Appointment;
import com.appointment.model.Doctor;
import com.appointment.repository.AppointmentRepository;
import com.appointment.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.*;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private EmailService emailService;

    // ========== BOOK APPOINTMENT ==========
    public Appointment bookAppointment(Appointment appointment) {
        // 1. Validate slot is not already taken
        boolean slotTaken = appointmentRepository.existsByDoctorNameAndAppointmentDateAndAppointmentTime(
                appointment.getDoctorName(),
                appointment.getAppointmentDate(),
                appointment.getAppointmentTime()
        );
        if (slotTaken) {
            throw new RuntimeException("This slot is already booked. Please choose another time.");
        }

        // 2. Check doctor's daily appointment limit
        long existingCount = appointmentRepository.countByDoctorNameAndAppointmentDate(
                appointment.getDoctorName(), appointment.getAppointmentDate());

        Optional<Doctor> doctor = doctorRepository.findByActiveTrue()
                .stream()
                .filter(d -> d.getName().equalsIgnoreCase(appointment.getDoctorName()))
                .findFirst();

        int maxAllowed = doctor.map(Doctor::getMaxAppointmentsPerDay).orElse(20);
        if (existingCount >= maxAllowed) {
            throw new RuntimeException("Doctor's schedule is full for this date. Please choose another day.");
        }

        // 3. Priority-based scheduling: Emergency → push to earliest available slot
        if (appointment.getPriority() == Appointment.Priority.EMERGENCY) {
            LocalTime earliest = findEarliestAvailableSlot(
                    appointment.getDoctorName(), appointment.getAppointmentDate(), doctor.orElse(null));
            if (earliest != null) {
                appointment.setAppointmentTime(earliest);
            }
        }

        // 4. Set status and save
        appointment.setStatus(Appointment.Status.CONFIRMED);
        Appointment saved = appointmentRepository.save(appointment);

        // 5. Send confirmation email
        emailService.sendConfirmationEmail(saved);

        return saved;
    }

    // Find the earliest open slot for a doctor on a given date
    private LocalTime findEarliestAvailableSlot(String doctorName, LocalDate date, Doctor doctor) {
        LocalTime start = (doctor != null) ? doctor.getStartTime() : LocalTime.of(9, 0);
        LocalTime end = (doctor != null) ? doctor.getEndTime() : LocalTime.of(17, 0);

        List<Appointment> existing = appointmentRepository.findByDoctorNameAndAppointmentDate(doctorName, date);
        Set<LocalTime> bookedTimes = new HashSet<>();
        for (Appointment a : existing) bookedTimes.add(a.getAppointmentTime());

        LocalTime slot = start;
        while (slot.isBefore(end)) {
            if (!bookedTimes.contains(slot)) return slot;
            slot = slot.plusMinutes(30);
        }
        return null; // No open slot
    }

    // ========== GET ALL ==========
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // ========== GET BY ID ==========
    public Appointment getById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
    }

    // ========== GET BY PATIENT EMAIL ==========
    public List<Appointment> getByPatientEmail(String email) {
        return appointmentRepository.findByPatientEmail(email);
    }

    // ========== CANCEL APPOINTMENT ==========
    public Appointment cancelAppointment(Long id) {
        Appointment appointment = getById(id);
        appointment.setStatus(Appointment.Status.CANCELLED);
        Appointment updated = appointmentRepository.save(appointment);
        emailService.sendCancellationEmail(updated);
        return updated;
    }

    // ========== UPDATE STATUS ==========
    public Appointment updateStatus(Long id, Appointment.Status status) {
        Appointment appointment = getById(id);
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }

    // ========== AVAILABLE SLOTS ==========
    public List<String> getAvailableSlots(String doctorName, LocalDate date) {
        Optional<Doctor> doctorOpt = doctorRepository.findByActiveTrue()
                .stream()
                .filter(d -> d.getName().equalsIgnoreCase(doctorName))
                .findFirst();

        LocalTime start = doctorOpt.map(Doctor::getStartTime).orElse(LocalTime.of(9, 0));
        LocalTime end = doctorOpt.map(Doctor::getEndTime).orElse(LocalTime.of(17, 0));

        List<Appointment> booked = appointmentRepository.findByDoctorNameAndAppointmentDate(doctorName, date);
        Set<LocalTime> bookedTimes = new HashSet<>();
        for (Appointment a : booked) {
            if (a.getStatus() != Appointment.Status.CANCELLED) {
                bookedTimes.add(a.getAppointmentTime());
            }
        }

        List<String> available = new ArrayList<>();
        LocalTime slot = start;
        while (slot.isBefore(end)) {
            if (!bookedTimes.contains(slot)) {
                available.add(slot.toString());
            }
            slot = slot.plusMinutes(30);
        }
        return available;
    }

    // ========== ANALYTICS ==========
    public Map<String, Object> getAnalytics() {
        Map<String, Object> analytics = new HashMap<>();

        // Total counts
        analytics.put("totalAppointments", appointmentRepository.count());

        // By status
        Map<String, Long> byStatus = new HashMap<>();
        for (Object[] row : appointmentRepository.countByStatus()) {
            byStatus.put(row[0].toString(), (Long) row[1]);
        }
        analytics.put("byStatus", byStatus);

        // By department
        Map<String, Long> byDepartment = new HashMap<>();
        for (Object[] row : appointmentRepository.countByDepartment()) {
            byDepartment.put(row[0].toString(), (Long) row[1]);
        }
        analytics.put("byDepartment", byDepartment);

        return analytics;
    }

    // ========== BY DATE RANGE ==========
    public List<Appointment> getByDateRange(LocalDate start, LocalDate end) {
        return appointmentRepository.findByAppointmentDateBetween(start, end);
    }
}
