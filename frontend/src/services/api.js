import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// ===== APPOINTMENTS =====
export const bookAppointment = (data) => API.post('/appointments', data);
export const getAllAppointments = () => API.get('/appointments');
export const getMyAppointments = (email) => API.get(`/appointments/patient/${email}`);
export const cancelAppointment = (id) => API.put(`/appointments/${id}/cancel`);
export const updateStatus = (id, status) => API.put(`/appointments/${id}/status?status=${status}`);
export const getAvailableSlots = (doctorName, date) =>
  API.get(`/appointments/slots?doctorName=${encodeURIComponent(doctorName)}&date=${date}`);
export const getAnalytics = () => API.get('/appointments/analytics');

// ===== DOCTORS =====
export const getDoctors = () => API.get('/doctors');
export const getDoctorsByDept = (dept) => API.get(`/doctors/department/${dept}`);
