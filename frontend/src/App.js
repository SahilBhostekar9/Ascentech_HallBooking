import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookingList from './BookingList';
import BookingForm from './BookingForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BookingList />} />
        <Route path="/add" element={<BookingForm />} />
        <Route path="/edit/:id" element={<BookingForm />} />
      </Routes>
    </Router>
  );
}

export default App;