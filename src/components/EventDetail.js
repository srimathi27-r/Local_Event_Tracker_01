import React, { useState } from 'react';

const API_BASE = 'http://localhost:5001';

export default function EventDetail({ event, onClose }) {
  const [fav, setFav] = useState(false);
  if (!event) return null;

  const imgSrc = event.image ? (event.image.startsWith('http') ? event.image : API_BASE + event.image) : null;
  const dateText = event.date ? new Date(event.date).toISOString().slice(0, 10) : '-';
  const tags = Array.isArray(event.tags)
    ? event.tags
    : typeof event.tags === 'string' && event.tags.trim()
      ? event.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
      : [event.category].filter(Boolean);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, background: '#dff7ee', overflow: 'auto', padding: '12px 16px 20px' }}>
      <div style={{ maxWidth: 1220, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#377d7a', cursor: 'pointer', fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            ← Back
          </button>
        </div>

        <div style={{ background: '#fff', borderRadius: 18, boxShadow: '0 12px 40px rgba(15, 118, 110, 0.12)', overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 0 }}>
            <section style={{ padding: 18 }}>
              {imgSrc ? (
                <div style={{ borderRadius: 14, overflow: 'hidden', height: 240, background: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={imgSrc} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', background: '#111827' }} />
                </div>
              ) : (
                <div style={{ borderRadius: 14, height: 240, background: 'linear-gradient(135deg, #e2e8f0, #f8fafc)' }} />
              )}

              <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {tags.map((tag) => (
                  <span key={tag} style={{ background: '#edf7f3', color: '#6b7280', padding: '4px 10px', borderRadius: 999, fontSize: 12 }}>{tag}</span>
                ))}
              </div>

              <div style={{ marginTop: 12 }}>
                <h3 style={{ margin: '0 0 8px', color: '#1f2937', fontSize: 18 }}>About The Event</h3>
                <p style={{ margin: 0, color: '#4b5563', lineHeight: 1.6, fontSize: 14 }}>
                  {event.details || 'Experience an unforgettable local event with live entertainment, engaging moments, and a welcoming crowd. Discover the vibe, enjoy the atmosphere, and make lasting memories.'}
                </p>
                <button onClick={() => alert('Read more placeholder')} style={{ marginTop: 8, background: 'transparent', border: 'none', color: '#ec4899', fontWeight: 700, cursor: 'pointer', padding: 0, fontSize: 13 }}>
                  Read More
                </button>
              </div>
            </section>

            <aside style={{ padding: 16, borderLeft: '1px solid #f1f5f9', background: '#fff' }}>
              <div style={{ display: 'grid', gap: 12, color: '#334155', fontSize: 14 }}>
                <Row icon="📅" label={dateText} />
                <Row icon="🕒" label={event.time || '-'} />
                <Row icon="⏱️" label={event.duration || '3 Hours'} />
                <Row icon="🏷️" label={event.language || event.category || '-'} />
                <Row icon="🎭" label={tags.join(', ')} multiline />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8, alignItems: 'start' }}>
                  <Row icon="📍" label={event.venue || '-'} multiline />
                  <button onClick={() => alert('Open location map placeholder')} style={{ alignSelf: 'center', background: '#4f83ff', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', fontSize: 12 }}>
                    Location
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 16 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 18, color: '#111827' }}>{event.price ? `₹${event.price}` : 'Free'} onwards</div>
                  <div style={{ marginTop: 4, color: '#f59e0b', fontWeight: 600, fontSize: 13 }}>{event.status || 'Filling Fast'}</div>
                </div>
                <button onClick={() => alert('Book now placeholder')} style={{ background: '#ec4899', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 16px', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                  Book Now
                </button>
              </div>

              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-start' }}>
                <button onClick={() => setFav((f) => !f)} style={{ background: fav ? '#ff6b81' : '#fff', border: fav ? 'none' : '1px solid #ffd1dc', padding: '6px 10px', borderRadius: 8, cursor: 'pointer', fontSize: 13 }}>
                  {fav ? 'Favorited ❤' : 'Add to Favorites ♡'}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, multiline = false }) {
  return (
    <div style={{ display: 'flex', alignItems: multiline ? 'flex-start' : 'center', gap: 8, lineHeight: 1.4, fontSize: 13 }}>
      <span style={{ width: 18, display: 'inline-flex', justifyContent: 'center' }}>{icon}</span>
      <span style={{ whiteSpace: multiline ? 'normal' : 'nowrap' }}>{label}</span>
    </div>
  );
}
