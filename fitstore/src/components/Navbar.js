import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';  // <-- Add this line to import the CSS

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark" style={{padding: '0.25rem 1rem', fontSize: '0.85rem'}}>
      <div className="container">
        <Link className="navbar-brand" to="/" style={{fontSize: '1.1rem', fontWeight: '600', lineHeight: '40px'}}>FitStore</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto" style={{lineHeight: '40px'}}>
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/cart">Cart</Link>
            </li>
            {isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link" to="/orders">Orders</Link>
              </li>
            )}
            {!isLoggedIn ? (
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            ) : (
              <li className="nav-item">
                <button className="btn btn-sm btn-warning ms-2" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
