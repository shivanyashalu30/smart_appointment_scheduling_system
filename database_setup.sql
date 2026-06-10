-- Run this in MySQL Workbench or MySQL CLI

CREATE DATABASE IF NOT EXISTS smart_appointment;
USE smart_appointment;

-- Tables are auto-created by Spring Boot (ddl-auto=update)
-- This script inserts sample doctor data so the app works immediately

INSERT INTO doctors (name, specialization, department, email, phone, available_days, start_time, end_time, max_appointments_per_day, active)
VALUES
  ('Dr. Anita Sharma',  'Cardiologist',      'Cardiology',       'anita@hospital.com',  '9876543210', 'MON,TUE,WED,THU,FRI', '09:00:00', '17:00:00', 20, true),
  ('Dr. Rahul Verma',   'Dermatologist',     'Dermatology',      'rahul@hospital.com',  '9876543211', 'MON,WED,FRI',         '10:00:00', '16:00:00', 15, true),
  ('Dr. Priya Singh',   'General Physician', 'General Medicine', 'priya@hospital.com',  '9876543212', 'MON,TUE,WED,THU,FRI', '08:00:00', '18:00:00', 25, true),
  ('Dr. Amit Gupta',    'Neurologist',       'Neurology',        'amit@hospital.com',   '9876543213', 'TUE,THU',             '09:00:00', '15:00:00', 10, true),
  ('Dr. Sunita Rao',    'Orthopedic',        'Orthopedics',      'sunita@hospital.com', '9876543214', 'MON,TUE,WED,THU,FRI', '09:00:00', '17:00:00', 18, true),
  ('Dr. Manish Kumar',  'Pediatrician',      'Pediatrics',       'manish@hospital.com', '9876543215', 'MON,WED,FRI',         '10:00:00', '16:00:00', 20, true);
