import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import './index.css';
import BookAppointment from './components/BookAppointment';
import MyAppointments from './components/MyAppointments';
import AdminDashboard from './components/AdminDashboard';

function Home() {
  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #1a56db, #0d47a1)',
        borderRadius: 16, padding: '48px 40px', color: 'white', marginBottom: 32, textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 10 }}>
          Smart Appointment Scheduling
        </h2>
        <p style={{ opacity: 0.85, fontSize: '1.05rem', maxWidth: 520, margin: '0 auto 28px' }}>
          Book healthcare appointments with real-time availability, priority scheduling, and instant email confirmations.
        </p>
        <Link to="/book" style={{
          background: 'white', color: '#1a56db', padding: '12px 28px',
          borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: '1rem'
        }}>
          Book Appointment →
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
        {[
          { icon: '📅', title: 'Real-Time Availability', desc: 'See live open slots for each doctor instantly.' },
          { icon: '🚨', title: 'Priority Scheduling', desc: 'Emergency cases are auto-assigned the earliest slot.' },
          { icon: '📧', title: 'Email Confirmations', desc: 'Instant confirmation and cancellation emails.' },
          { icon: '📊', title: 'Admin Analytics', desc: 'Track appointments by status and department.' },
        ].map(f => (
          <div className="card" key={f.title} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', marginBottom: 12 }}>{f.icon}</div>
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
            <p style={{ color: '#718096', fontSize: '0.9rem' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <h1>🏥 Smart Appointment</h1>
        <div>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/book">Book</NavLink>
          <NavLink to="/my-appointments">My Appointments</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
