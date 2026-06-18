import React from 'react';
import EventCard from './EventCard';

export default function EventList({ events, favorites, onToggleFavorite, onOpen }) {
  if (!events || events.length === 0) return <div style={{ textAlign: 'center', color: '#666' }}>No events found.</div>;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
      {events.map((ev) => (
        <EventCard key={ev._id || ev.id} event={ev} isFavorite={favorites.includes(ev._id || ev.id)} onToggleFavorite={onToggleFavorite} onOpen={onOpen} />
      ))}
    </div>
  );
}
