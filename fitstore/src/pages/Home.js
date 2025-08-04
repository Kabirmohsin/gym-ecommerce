import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <div className="hero-section">
        <button className="shop-now-btn" onClick={() => navigate('/products')}>
          Shop Now
        </button>
      </div>
      <footer className="home-footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} FitStore. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
