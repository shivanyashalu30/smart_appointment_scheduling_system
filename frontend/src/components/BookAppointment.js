import React, { useState, useEffect } from 'react';
import { bookAppointment, getDoctors, getAvailableSlots } from '../services/api';

const DEPARTMENTS = ['Cardiology', 'Dermatology', 'General Medicine', 'Neurology', 'Orthopedics', 'Pediatrics'];

export default function BookAppointment() {
  const [form, setForm] = useState({
    patientName: '', patientEmail: '', patientPhone: '',
    doctorName: '', department: '', appointmentDate: '',
    appointmentTime: '', reason: '', priority: 'MEDIUM'
  });
  const [doctors, setDoctors] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getDoctors().then(r => setDoctors(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (form.doctorName && form.appointmentDate) {
      getAvailableSlots(form.doctorName, form.appointmentDate)
        .then(r => setSlots(r.data))
        .catch(() => setSlots([]));
    }
  }, [form.doctorName, form.appointmentDate]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await bookAppointment(form);
      setMessage({ type: 'success', text: '✅ Appointment booked! A confirmation email has been sent.' });
      setForm({ patientName: '', patientEmail: '', patientPhone: '', doctorName: '',
        department: '', appointmentDate: '', appointmentTime: '', reason: '', priority: 'MEDIUM' });
      setSlots([]);
    } catch (err) {
      setMessage({ type: 'error', text: '❌ ' + (err.response?.data?.error || 'Booking failed. Please try again.') });
    }
    setLoading(false);
  };

  const filteredDoctors = form.department
    ? doctors.filter(d => d.department === form.department)
    : doctors;

  return (
    <div>
      <div className="page-header">
        <h2>Book an Appointment</h2>
        <p>Fill in the details below to schedule your visit</p>
      </div>

      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Patient Name *</label>
              <input name="patientName" value={form.patientName} onChange={handleChange}
                placeholder="Full name" required />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input name="patientEmail" type="email" value={form.patientEmail} onChange={handleChange}
                placeholder="your@email.com" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input name="patientPhone" value={form.patientPhone} onChange={handleChange}
                placeholder="+91 XXXXXXXXXX" />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="EMERGENCY">🚨 Emergency</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Department *</label>
              <select name="department" value={form.department} onChange={handleChange} required>
                <option value="">Select Department</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Doctor *</label>
              <select name="doctorName" value={form.doctorName} onChange={handleChange} required>
                <option value="">Select Doctor</option>
                {filteredDoctors.map(d => (
                  <option key={d.id} value={d.name}>{d.name} — {d.specialization}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Appointment Date *</label>
              <input name="appointmentDate" type="date" value={form.appointmentDate} onChange={handleChange}
                min={new Date().toISOString().split('T')[0]} required />
            </div>
            <div className="form-group">
              <label>Preferred Time *</label>
              {slots.length > 0 ? (
                <>
                  <p style={{ fontSize: '0.82rem', color: '#718096', marginBottom: 8 }}>
                    Available slots (select one):
                  </p>
                  <div className="slots-grid">
                    {slots.map(slot => (
                      <button type="button" key={slot}
                        className={`slot-btn ${form.appointmentTime === slot ? 'selected' : ''}`}
                        onClick={() => setForm({ ...form, appointmentTime: slot })}>
                        {slot}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <input name="appointmentTime" type="time" value={form.appointmentTime}
                  onChange={handleChange} required />
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Reason for Visit</label>
            <textarea name="reason" value={form.reason} onChange={handleChange}
              rows={3} placeholder="Briefly describe your symptoms or reason..." />
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
}
