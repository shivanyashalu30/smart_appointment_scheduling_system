package com.appointment.controller;

import com.appointment.model.Doctor;
import com.appointment.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "http://localhost:3000")
public class DoctorController {

    @Autowired
    private DoctorRepository doctorRepository;

    // Get all active doctors
    @GetMapping
    public ResponseEntity<List<Doctor>> getAll() {
        return ResponseEntity.ok(doctorRepository.findByActiveTrue());
    }

    // Get by department
    @GetMapping("/department/{dept}")
    public ResponseEntity<List<Doctor>> getByDepartment(@PathVariable String dept) {
        return ResponseEntity.ok(doctorRepository.findByDepartment(dept));
    }

    // Add doctor (admin)
    @PostMapping
    public ResponseEntity<Doctor> addDoctor(@RequestBody Doctor doctor) {
        return ResponseEntity.ok(doctorRepository.save(doctor));
    }

    // Update doctor
    @PutMapping("/{id}")
    public ResponseEntity<Doctor> update(@PathVariable Long id, @RequestBody Doctor updated) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        updated.setId(id);
        return ResponseEntity.ok(doctorRepository.save(updated));
    }

    // Deactivate doctor
    @PutMapping("/{id}/deactivate")
    public ResponseEntity<Doctor> deactivate(@PathVariable Long id) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        doctor.setActive(false);
        return ResponseEntity.ok(doctorRepository.save(doctor));
    }
}
