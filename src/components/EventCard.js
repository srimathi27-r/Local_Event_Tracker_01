import React from 'react';

const API_BASE = 'http://localhost:5001';

export default function EventCard({ event, isFavorite, onToggleFavorite, onOpen }) {
  const dateLabel = event.date ? new Date(event.date).toLocaleDateString() : '';
  const timeLabel = event.time || '';
  const imgSrc = event.image ? (event.image.startsWith('http') ? event.image : API_BASE + event.image) : null;

  return (
    <div style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column' }}>
      {imgSrc ? (
        <div style={{ height: 160, overflow: 'hidden' }}>
          <img src={imgSrc} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
      ) : (
        <div style={{ height: 160, background: '#f0f0f0' }} />
      )}

      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#0f766e' }}>{event.title}</h3>
          <button onClick={() => onToggleFavorite(event._id)} style={{ background: isFavorite ? '#ff6b81' : '#fff', border: '1px solid #ffd1dc', padding: '6px', borderRadius: 8, cursor: 'pointer', width: 38, height: 34 }} aria-label="favorite">
            {isFavorite ? '❤' : '♡'}
          </button>
        </div>

        <div style={{ color: '#4b5563', fontSize: 13 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>📅 {dateLabel} {timeLabel && `· ${timeLabel}`}</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>📍 {event.venue}</div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => onOpen(event)} style={{ background: '#06b6d4', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>
            View
          </button>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>{event.ticketsSold ? `${event.ticketsSold} sold` : ''}</div>
        </div>
      </div>
    </div>
  );
}
