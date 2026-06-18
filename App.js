import React from 'react';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import EventDiary from './components/EventDiary';
import UserAuth from './components/UserAuth';
import OrganizerAuth from './components/OrganizerAuth';
import OrganizerDashboard from './components/OrganizerDashboard';

function RequireUserAuth({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/home"
          element={
            <RequireUserAuth>
              <Home />
            </RequireUserAuth>
          }
        />
        <Route path="/login" element={<UserAuth mode="login" />} />
        <Route path="/signup" element={<UserAuth mode="signup" />} />
        <Route path="/organizer-login" element={<OrganizerAuth mode="login" />} />
        <Route path="/organizer-signup" element={<OrganizerAuth mode="signup" />} />
        <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />
        <Route path="/event-diary" element={<EventDiary />} />
      </Routes>
    </Router>
  );
}

export default App;
