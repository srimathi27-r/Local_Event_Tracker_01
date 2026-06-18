import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5001';

export default function EventDiary() {
  const navigate = useNavigate();
  const organizer = JSON.parse(localStorage.getItem('organizer') || 'null');

  const [form, setForm] = useState({
    title: '',
    details: '',
    date: '',
    time: '',
    venue: '',
    type: 'Paid',
    seats: '',
    price: '',
    status: 'Confirmed',
    category: 'Music',
    tags: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleFile = (e) => setImageFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!organizer || !(organizer._id || organizer.id)) {
      setMessage('Organizer not found. Please login.');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const fd = new FormData();
      fd.append('organizerId', organizer._id || organizer.id);
      fd.append('title', form.title);
      fd.append('details', form.details);
      fd.append('date', form.date);
      fd.append('time', form.time);
      fd.append('venue', form.venue);
      fd.append('type', form.type);
      fd.append('seats', form.seats);
      fd.append('price', form.price);
      fd.append('status', form.status);
      fd.append('category', form.category);
      fd.append('tags', form.tags);
      if (imageFile) fd.append('image', imageFile);

      const res = await fetch(`${API_BASE}/api/event/event`, {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create event');
      setMessage('Event created successfully');
      setTimeout(() => navigate('/organizer-dashboard'), 800);
    } catch (err) {
      setMessage(err.message || 'Error creating event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 18 }}>Create Event</h2>
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr',
            gridTemplateAreas: `
              "image category"
              "title tags"
              "details details"
              "date time"
              "venue venue"
              "type price"
              "seats status"
            `,
            rowGap: 24,
            columnGap: 16,
            alignItems: 'start',
          }}
        >
          <div style={{ gridArea: 'image' }}>
            <label style={{ display: 'block', marginBottom: 8 }}>Event Image</label>
            <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'block' }} />
          </div>

          <div style={{ gridArea: 'category', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={{ display: 'block', marginBottom: 6 }}>Event Category</label>
              <select name="category" value={form.category} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }}>
                <option>Music</option>
                <option>Workshop</option>
                <option>Festival</option>
                <option>Talk</option>
                <option>Sports</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: 6 }}>Tags (comma separated)</label>
              <input name="tags" value={form.tags} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
            </div>

            <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
              <button type="submit" disabled={loading} style={{ background: '#7c3aed', color: '#fff', padding: '8px 14px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                {loading ? 'Creating...' : 'Create Event'}
              </button>
              <button type="button" onClick={() => navigate('/organizer-dashboard')} style={{ background: '#eee', padding: '8px 14px', border: 'none', borderRadius: 6 }}>
                Cancel
              </button>
            </div>

            {message && <div style={{ marginTop: 6, color: message.includes('success') ? 'green' : 'red' }}>{message}</div>}
          </div>

          <div style={{ gridArea: 'title' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Title</label>
            <input name="title" value={form.title} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} required />
          </div>

          <div style={{ gridArea: 'tags' }} />

          <div style={{ gridArea: 'details' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Details</label>
            <textarea name="details" value={form.details} onChange={handleChange} rows={4} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          </div>

          <div style={{ gridArea: 'date' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          </div>

          <div style={{ gridArea: 'time' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Time</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          </div>

          <div style={{ gridArea: 'venue' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Venue</label>
            <input name="venue" value={form.venue} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          </div>

          <div style={{ gridArea: 'type' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Type</label>
            <select name="type" value={form.type} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }}>
              <option>Paid</option>
              <option>Free</option>
            </select>
          </div>

          <div style={{ gridArea: 'price' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Price</label>
            <input name="price" value={form.price} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          </div>

          <div style={{ gridArea: 'seats' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Seats</label>
            <input name="seats" value={form.seats} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          </div>

          <div style={{ gridArea: 'status' }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Status</label>
            <select name="status" value={form.status} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 6 }}>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>
          </div>
        </form>
      </div>
    </div>
  );
}
