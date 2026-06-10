import React, { useState, useEffect } from 'react';
import { getAllAppointments, getAnalytics, updateStatus } from '../services/api';

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [apptRes, analyticsRes] = await Promise.all([getAllAppointments(), getAnalytics()]);
      setAppointments(apptRes.data);
      setAnalytics(analyticsRes.data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to load data.' });
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateStatus(id, status);
      setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
      setMessage({ type: 'success', text: `Status updated to ${status}` });
    } catch {
      setMessage({ type: 'error', text: 'Update failed.' });
    }
  };

  const filtered = filter === 'ALL' ? appointments : appointments.filter(a => a.status === filter);
  const byStatus = analytics?.byStatus || {};
  const byDept   = analytics?.byDepartment || {};

  const badgeClass = status => ({
    CONFIRMED: 'badge-confirmed', PENDING: 'badge-pending',
    CANCELLED: 'badge-cancelled', COMPLETED: 'badge-completed'
  }[status] || 'badge-pending');

  return (
    <div>
      <div className="page-header">
        <h2>Admin Dashboard</h2>
        <p>Manage all appointments and view analytics</p>
      </div>

      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="number">{analytics?.totalAppointments ?? '—'}</div>
          <div className="label">Total Appointments</div>
        </div>
        {Object.entries(byStatus).map(([status, count]) => (
          <div className="stat-card" key={status}>
            <div className="number">{count}</div>
            <div className="label">{status}</div>
          </div>
        ))}
      </div>

      {/* By Department */}
      {Object.keys(byDept).length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: 16, fontWeight: 700 }}>Appointments by Department</h3>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {Object.entries(byDept).map(([dept, count]) => (
              <div key={dept} style={{ background: '#ebf4ff', borderRadius: 8, padding: '10px 18px', textAlign: 'center' }}>
                <div style={{ fontWeight: 800, fontSize: '1.2rem', color: '#1a56db' }}>{count}</div>
                <div style={{ fontSize: '0.82rem', color: '#4a5568' }}>{dept}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="card">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
          {['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map(s => (
            <button key={s} className={`btn ${filter === s ? 'btn-primary' : ''}`}
              style={filter !== s ? { background: '#e2e8f0', color: '#4a5568' } : {}}
              onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>#</th><th>Patient</th><th>Doctor</th><th>Date</th>
                <th>Time</th><th>Priority</th><th>Status</th><th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr key={a.id}>
                  <td style={{ color: '#a0aec0', fontSize: '0.85rem' }}>{i + 1}</td>
                  <td>
                    <strong>{a.patientName}</strong>
                    <div style={{ fontSize: '0.78rem', color: '#718096' }}>{a.patientEmail}</div>
                  </td>
                  <td>{a.doctorName}<div style={{ fontSize: '0.78rem', color: '#718096' }}>{a.department}</div></td>
                  <td>{a.appointmentDate}</td>
                  <td>{a.appointmentTime}</td>
                  <td><span className={`badge badge-${a.priority?.toLowerCase()}`}>{a.priority}</span></td>
                  <td><span className={`badge ${badgeClass(a.status)}`}>{a.status}</span></td>
                  <td>
                    <select style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.85rem' }}
                      value={a.status}
                      onChange={e => handleStatusChange(a.id, e.target.value)}>
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p style={{ textAlign: 'center', padding: 24, color: '#a0aec0' }}>No appointments found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
