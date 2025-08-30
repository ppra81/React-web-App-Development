import React from 'react';
import BookingForm from '../components/BookingForm';
import './Booking.css';

const Booking = () => {
  return (
    <div className="booking">
      <h2>Book a Table</h2>
      <BookingForm />
    </div>
  );
};

export default Booking;
