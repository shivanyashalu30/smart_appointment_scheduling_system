import React, { useState } from 'react';
import { getMyAppointments, cancelAppointment } from '../services/api';

export default function MyAppointments() {
  const [email, setEmail] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [searched, setSearched] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSearch = async e => {
    e.preventDefault();
    try {
      const res = await getMyAppointments(email);
      setAppointments(res.data);
      setSearched(true);
    } catch {
      setMessage({ type: 'error', text: 'Could not fetch appointments.' });
    }
  };

  const handleCancel = async id => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await cancelAppointment(id);
      setMessage({ type: 'success', text: 'Appointment cancelled.' });
      setAppointments(appointments.map(a => a.id === id ? { ...a, status: 'CANCELLED' } : a));
    } catch {
      setMessage({ type: 'error', text: 'Cancellation failed.' });
    }
  };

  const badgeClass = status => ({
    CONFIRMED: 'badge-confirmed', PENDING: 'badge-pending',
    CANCELLED: 'badge-cancelled', COMPLETED: 'badge-completed'
  }[status] || 'badge-pending');

  return (
    <div>
      <div className="page-header">
        <h2>My Appointments</h2>
        <p>Enter your email to view your bookings</p>
      </div>

      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="card">
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12 }}>
          <input style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: '1.5px solid #e2e8f0', fontSize: '0.95rem' }}
            type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com" required />
          <button className="btn btn-primary" type="submit">Search</button>
        </form>
      </div>

      {searched && appointments.length === 0 && (
        <div className="alert alert-info">No appointments found for this email.</div>
      )}

      {appointments.length > 0 && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Doctor</th><th>Department</th><th>Date</th><th>Time</th>
                <th>Priority</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id}>
                  <td><strong>{a.doctorName}</strong></td>
                  <td>{a.department}</td>
                  <td>{a.appointmentDate}</td>
                  <td>{a.appointmentTime}</td>
                  <td><span className={`badge badge-${a.priority?.toLowerCase()}`}>{a.priority}</span></td>
                  <td><span className={`badge ${badgeClass(a.status)}`}>{a.status}</span></td>
                  <td>
                    {a.status !== 'CANCELLED' && a.status !== 'COMPLETED' && (
                      <button className="btn btn-danger" style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                        onClick={() => handleCancel(a.id)}>Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
