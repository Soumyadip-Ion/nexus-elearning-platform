import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token'); // Check if logged in

  // Don't show this navbar on the dashboard (since dashboard has its own header)
  if (location.pathname.includes('/student') || location.pathname.includes('/admin')) {
    return null; 
  }

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 50px', backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', position: 'fixed', top: 0, width: '100%', boxSizing: 'border-box', zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      
      {/* Logo Area */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => navigate('/')}>
        <div style={{ width: '40px', height: '40px', backgroundColor: '#4f46e5', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '24px' }}>N</div>
        <h1 style={{ margin: 0, fontSize: '24px', color: '#1e293b', letterSpacing: '-1px' }}>Nexus</h1>
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#475569', fontWeight: '500' }}>Home</span>
        <span onClick={() => alert("Browse courses coming soon!")} style={{ cursor: 'pointer', color: '#475569', fontWeight: '500' }}>Explore Courses</span>
        <span style={{ cursor: 'pointer', color: '#475569', fontWeight: '500' }}>About Us</span>
      </div>

      {/* Auth Buttons */}
      <div style={{ display: 'flex', gap: '15px' }}>
        {token ? (
          <button onClick={() => navigate('/student')} style={{ padding: '10px 20px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(16, 185, 129, 0.2)' }}>
            Go to Dashboard
          </button>
        ) : (
          <>
            <button onClick={() => navigate('/login')} style={{ padding: '10px 20px', backgroundColor: 'transparent', color: '#4f46e5', border: '2px solid #4f46e5', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
              Login
            </button>
            <button onClick={() => navigate('/register')} style={{ padding: '10px 20px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(79, 70, 229, 0.3)' }}>
              Get Started
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;