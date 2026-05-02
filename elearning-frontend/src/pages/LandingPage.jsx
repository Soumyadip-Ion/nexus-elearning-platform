import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', paddingTop: '80px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* Hero Section */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '100px 20px', textAlign: 'center', background: 'linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)' }}>
        <span style={{ backgroundColor: '#4f46e5', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Next-Gen Learning Platform
        </span>
        <h1 style={{ fontSize: '56px', color: '#0f172a', margin: '0 0 20px 0', maxWidth: '800px', lineHeight: '1.1', letterSpacing: '-2px' }}>
          Master your future with <span style={{ color: '#4f46e5' }}>AI-Powered</span> Learning.
        </h1>
        <p style={{ fontSize: '20px', color: '#475569', maxWidth: '600px', margin: '0 0 40px 0', lineHeight: '1.6' }}>
          Join Nexus to experience interactive courses, 24/7 AI tutor support, and secure cloud-based education. Built for the modern student.
        </p>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <button onClick={() => navigate('/register')} style={{ padding: '15px 30px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)' }}>
            Start Learning for Free
          </button>
          <button onClick={() => navigate('/login')} style={{ padding: '15px 30px', backgroundColor: 'white', color: '#0f172a', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            Student Login
          </button>
        </div>
      </div>

      {/* Features Grid - Showcases your Synopsis Features */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '36px', color: '#0f172a', marginBottom: '50px' }}>Why Choose Nexus?</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          
          {/* Feature 1 */}
          <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '40px', marginBottom: '20px' }}>🤖</div>
            <h3 style={{ fontSize: '22px', margin: '0 0 10px 0', color: '#1e293b' }}>AI Tutor Support</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>Stuck on a problem? Our integrated Groq-powered Llama 3 model is available 24/7 to solve your doubts instantly.</p>
          </div>

          {/* Feature 2 */}
          <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '40px', marginBottom: '20px' }}>☁️</div>
            <h3 style={{ fontSize: '22px', margin: '0 0 10px 0', color: '#1e293b' }}>AWS Cloud Access</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>Experience seamless, buffer-free video streaming and asset delivery powered by AWS EC2 and S3 architecture.</p>
          </div>

          {/* Feature 3 */}
          <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '40px', marginBottom: '20px' }}>🔐</div>
            <h3 style={{ fontSize: '22px', margin: '0 0 10px 0', color: '#1e293b' }}>Secure Authentication</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>Your data is protected. We use JWT (JSON Web Tokens) and Two-Factor Authentication (OTP) for all transactions.</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default LandingPage;