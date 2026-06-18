
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5001';

export default function OrganizerDashboard() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const organizer = JSON.parse(localStorage.getItem('organizer'));

  useEffect(() => {
    async function fetchEvents() {
      if (!organizer?.id && !organizer?._id) return;
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/event/list/${organizer._id || organizer.id}`);
        const data = await res.json();
        setEvents(data.events || []);
      } catch (err) {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, [organizer]);

  // Summary stats (mocked for now)
  const stats = {
    totalEvents: events.length,
    userRegistration: '-',
    ticketSold: events.reduce((sum, e) => sum + (e.ticketsSold || 0), 0),
    totalEarnings: '-',
    webTraffic: 914,
  };

  return (
    <div className="page-bg" style={{ display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{ width: 200, background: '#7c3aed', color: '#fff', display: 'flex', flexDirection: 'column', padding: 24 }}>
        <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 32 }}>Dashboard</div>
        <nav style={{ flex: 1 }}>
          <div style={{ margin: '16px 0', cursor: 'pointer', fontWeight: 600 }}>Dashboard</div>
          <div style={{ margin: '16px 0', cursor: 'pointer' }} onClick={() => navigate('/event-diary')}>Event Diary</div>
          <div style={{ margin: '16px 0', cursor: 'pointer' }}>Profile</div>
          <div style={{ margin: '16px 0', cursor: 'pointer' }}>Login</div>
        </nav>
      </aside>
      {/* Main Content */}
      <main style={{ flex: 1, padding: 32 }}>
        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 32 }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.totalEvents}</div>
            <div style={{ color: '#7c3aed', fontWeight: 600 }}>New Events</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.userRegistration}</div>
            <div style={{ color: '#7c3aed', fontWeight: 600 }}>User Registration</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.ticketSold}</div>
            <div style={{ color: '#7c3aed', fontWeight: 600 }}>Ticket Sold</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.totalEarnings}</div>
            <div style={{ color: '#7c3aed', fontWeight: 600 }}>Total Earnings</div>
          </div>
        </div>
        {/* Dashboard Widgets */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 32 }}>
          {/* Upcoming Events */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <h3 style={{ color: '#ec4899', fontWeight: 700, marginBottom: 16 }}>Upcoming Events</h3>
            {loading ? (
              <div style={{ color: '#7c3aed' }}>Loading events...</div>
            ) : events.length === 0 ? (
              <div style={{ color: '#7c3aed' }}>No upcoming events.</div>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {events.map(event => (
                  <li key={event._id} style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, background: '#eee', borderRadius: 8, marginRight: 16, overflow: 'hidden' }}>
                      {event.image ? <img src={API_BASE + event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : null}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700 }}>{event.title}</div>
                      <div style={{ color: '#7c3aed', fontSize: 13 }}>{event.date} • Tickets Sold: {event.ticketsSold}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Web Traffic & Ticket Sold */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Web Traffic Widget */}
            <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 style={{ color: '#7c3aed', fontWeight: 700, marginBottom: 8 }}>Web Traffic</h3>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Today's Visitor <span style={{ color: '#a21caf' }}>{stats.webTraffic}</span></div>
              {/* Simple static chart */}
              <svg width="100%" height="60" viewBox="0 0 200 60">
                <polyline fill="none" stroke="#a21caf" strokeWidth="3" points="0,50 30,40 60,30 90,35 120,20 150,40 200,15" />
                <circle cx="0" cy="50" r="4" fill="#a21caf" />
                <circle cx="30" cy="40" r="4" fill="#a21caf" />
                <circle cx="60" cy="30" r="4" fill="#a21caf" />
                <circle cx="90" cy="35" r="4" fill="#a21caf" />
                <circle cx="120" cy="20" r="4" fill="#a21caf" />
                <circle cx="150" cy="40" r="4" fill="#a21caf" />
                <circle cx="200" cy="15" r="4" fill="#a21caf" />
              </svg>
            </div>
            {/* Ticket Sold Widget */}
            <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 style={{ color: '#ec4899', fontWeight: 700, marginBottom: 8 }}>Ticket Sold</h3>
              {events.length === 0 ? (
                <div style={{ color: '#7c3aed' }}>No event data.</div>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {events.map(event => (
                    <li key={event._id} style={{ marginBottom: 8 }}>
                      <div style={{ fontWeight: 600 }}>{event.title}</div>
                      <div style={{ width: '100%', height: 8, background: '#eee', borderRadius: 4, marginBottom: 2 }}>
                        <div style={{ height: 8, background: '#ec4899', borderRadius: 4, width: `${Math.min(100, (event.ticketsSold || 0) * 10)}%` }}></div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
