import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventList from './EventList';
import EventDetail from './EventDetail';

const API_BASE = 'http://localhost:5001';

export default function Home() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));
  const [detailEvent, setDetailEvent] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/event/all`);
        const data = await res.json();
        setEvents(data.events || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const filtered = events.filter((e) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return (e.title || '').toLowerCase().includes(s) || (e.venue || '').toLowerCase().includes(s) || (e.details || '').toLowerCase().includes(s);
  });

  return (
    <div style={{ padding: 20 }}>
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0, color: '#0f766e' }}>Upcoming Events in Chennai</h2>
          <div style={{ marginTop: 10 }}>
            <button onClick={() => alert('Map placeholder')} style={{ background: '#06b6d4', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 20, cursor: 'pointer' }}>Show Location Map</button>
          </div>
        </header>

        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '80%', display: 'flex', gap: 8 }}>
            <input placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 28, border: '1px solid #e6f7f5', boxShadow: 'inset 0 1px 0 rgba(0,0,0,0.02)' }} />
            <button onClick={() => {}} style={{ background: '#06b6d4', border: 'none', color: '#fff', padding: '0 14px', borderRadius: 28 }}>🔍</button>
            <button onClick={() => setSearch('')} style={{ background: '#fff', border: '1px solid #e6f7f5', color: '#06b6d4', padding: '0 12px', borderRadius: 28 }}>⚙️</button>
          </div>
        </div>

        <main>
          {loading ? (
            <div style={{ textAlign: 'center', color: '#666' }}>Loading events…</div>
          ) : (
            <EventList events={filtered} favorites={favorites} onToggleFavorite={toggleFavorite} onOpen={(ev) => setDetailEvent(ev)} />
          )}
        </main>

        <EventDetail event={detailEvent} onClose={() => setDetailEvent(null)} />
      </div>
    </div>
  );
}
