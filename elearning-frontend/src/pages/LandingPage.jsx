import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', margin: '-20px' }}>
      
      {/* Navigation Bar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px', letterSpacing: '-0.5px' }}>
          <span style={{ fontSize: '28px' }}>🎓</span> Nexus Learning
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button 
            onClick={() => navigate('/login')} 
            style={{ padding: '10px 24px', backgroundColor: 'transparent', color: '#4f46e5', border: '2px solid #4f46e5', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '15px' }}
          >
            Log In
          </button>
          <button 
            onClick={() => navigate('/register')} 
            style={{ padding: '10px 24px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '15px', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)' }}
          >
            Sign Up Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '100px 20px', background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)' }}>
        <span style={{ backgroundColor: '#c7d2fe', color: '#4338ca', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '700', marginBottom: '24px', letterSpacing: '0.5px' }}>
          🚀 THE FUTURE OF EDUCATION
        </span>
        
        <h1 style={{ fontSize: '4rem', color: '#0f172a', marginBottom: '24px', maxWidth: '900px', lineHeight: '1.1', fontWeight: '800', letterSpacing: '-1px' }}>
          Master new skills with <span style={{ color: '#4f46e5', textDecoration: 'underline', textDecorationColor: '#a5b4fc' }}>world-class</span> instruction.
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '40px', maxWidth: '600px', lineHeight: '1.6' }}>
          Whether you are diving into Data Science, mastering React.js, or exploring the Humanities, build your future here.
        </p>
        
        <div style={{ display: 'flex', gap: '20px' }}>
           <button 
             onClick={() => navigate('/register')} 
             style={{ padding: '16px 32px', fontSize: '1.1rem', backgroundColor: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.3)' }}
           >
            Start Learning Today
          </button>
        </div>
      </main>

      {/* Value Props Section */}
      <section style={{ display: 'flex', justifyContent: 'center', gap: '30px', padding: '80px 40px', backgroundColor: 'white', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px', maxWidth: '350px', padding: '30px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '40px', marginBottom: '20px' }}>💻</div>
          <h3 style={{ color: '#0f172a', marginBottom: '12px', fontSize: '20px', fontWeight: '700' }}>Learn Anywhere</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>Access your high-definition courses on desktop, tablet, or mobile. Your progress syncs instantly to the cloud.</p>
        </div>
        
        <div style={{ flex: '1 1 300px', maxWidth: '350px', padding: '30px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '40px', marginBottom: '20px' }}>🏆</div>
          <h3 style={{ color: '#0f172a', marginBottom: '12px', fontSize: '20px', fontWeight: '700' }}>Expert Curriculum</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>Syllabuses designed by industry professionals to take you from beginner to job-ready fast.</p>
        </div>
        
        <div style={{ flex: '1 1 300px', maxWidth: '350px', padding: '30px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '40px', marginBottom: '20px' }}>🔒</div>
          <h3 style={{ color: '#0f172a', marginBottom: '12px', fontSize: '20px', fontWeight: '700' }}>Secure Enrollment</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>Enterprise-grade security protecting your data and seamless integration for course enrollment.</p>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ backgroundColor: '#0f172a', color: '#94a3b8', textAlign: 'center', padding: '30px', fontSize: '14px' }}>
        <p>© 2026 Nexus E-Learning Platform. Built for MCA Final Year Project.</p>
      </footer>
    </div>
  );
};

export default LandingPage;