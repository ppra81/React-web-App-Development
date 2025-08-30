import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to Little Lemon Restaurant</h1>
      <p>Enjoy a great meal with us!</p>
      <Link to="/booking">Book a Table</Link>
    </div>
  );
};

export default Home;