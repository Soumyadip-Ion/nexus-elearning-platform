import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AITutor from '../components/AITutor';
import Certificate from '../components/Certificate'; // <-- We import the certificate generator!

const StudentHome = () => {
  const navigate = useNavigate();
  
  // Theme and UI States
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const [showCertificate, setShowCertificate] = useState(false); // <-- State to show the certificate

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const theme = {
    bg: isDarkMode ? '#111827' : '#f8fafc',
    card: isDarkMode ? '#1f2937' : 'white',
    text: isDarkMode ? '#f9fafb' : '#1e293b',
    subText: isDarkMode ? '#9ca3af' : '#64748b',
    header: isDarkMode ? '#1f2937' : 'white',
    accent: '#4f46e5'
  };

  return (
    <div style={{ backgroundColor: theme.bg, minHeight: '100vh', transition: '0.3s', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* MINIMAL HEADER */}
      <div style={{ backgroundColor: theme.header, padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '35px', height: '35px', backgroundColor: theme.accent, borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '20px' }}>N</div>
          <h2 style={{ margin: 0, color: theme.text, fontSize: '22px' }}>Nexus Portal</h2>
        </div>
        
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button onClick={() => setIsDarkMode(!isDarkMode)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} style={{ padding: '8px 16px', backgroundColor: isDarkMode ? '#374151' : '#f1f5f9', color: '#ef4444', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
        
        {/* WELCOME BANNER */}
        <div style={{ backgroundColor: theme.accent, borderRadius: '16px', padding: '40px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.4)' }}>
          <div>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Dashboard Overview</span>
            <h1 style={{ fontSize: '36px', margin: '15px 0 10px 0' }}>Welcome back, Student! 👋</h1>
            <p style={{ fontSize: '16px', opacity: 0.9, margin: 0 }}>You've learned for 14 hours this week. Keep up the great work!</p>
          </div>
          <div style={{ fontSize: '80px', opacity: 0.8 }}>🎓</div>
        </div>

        {/* QUICK STATS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '30px' }}>
          <div style={{ backgroundColor: theme.card, padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontSize: '40px' }}>📚</div>
            <div>
              <h3 style={{ margin: 0, fontSize: '24px', color: theme.text }}>4</h3>
              <p style={{ margin: 0, color: theme.subText, fontSize: '14px' }}>Enrolled Courses</p>
            </div>
          </div>
          <div style={{ backgroundColor: theme.card, padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontSize: '40px' }}>✅</div>
            <div>
              <h3 style={{ margin: 0, fontSize: '24px', color: theme.text }}>2</h3>
              <p style={{ margin: 0, color: theme.subText, fontSize: '14px' }}>Completed Courses</p>
            </div>
          </div>
          <div style={{ backgroundColor: theme.card, padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontSize: '40px' }}>🏆</div>
            <div>
              <h3 style={{ margin: 0, fontSize: '24px', color: theme.text }}>1</h3>
              <p style={{ margin: 0, color: theme.subText, fontSize: '14px' }}>Certificates Earned</p>
            </div>
          </div>
        </div>

        {/* CONTINUE LEARNING & ACTIONS */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginTop: '30px' }}>
          
          {/* Progress Card */}
          <div style={{ backgroundColor: theme.card, padding: '30px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 20px 0', color: theme.text, fontSize: '20px' }}>Continue Learning</h3>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <div style={{ width: '120px', height: '80px', backgroundColor: '#e2e8f0', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '30px' }}>⚛️</div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 5px 0', color: theme.text, fontSize: '18px' }}>Mastering React.js</h4>
                <p style={{ margin: '0 0 15px 0', color: theme.subText, fontSize: '14px' }}>Module 4: React Hooks In-Depth</p>
                <div style={{ width: '100%', backgroundColor: isDarkMode ? '#374151' : '#e2e8f0', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '65%', backgroundColor: '#10b981', height: '100%', borderRadius: '4px' }}></div>
                </div>
                <p style={{ margin: '5px 0 0 0', color: theme.subText, fontSize: '12px', textAlign: 'right' }}>65% Complete</p>
              </div>
            </div>
            <button onClick={() => navigate('/student/courses')} style={{ width: '100%', padding: '12px', backgroundColor: theme.accent, color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px' }}>
              Resume Course
            </button>
          </div>

          {/* Action Menu - Fully Functional Now */}
          <div style={{ backgroundColor: theme.card, padding: '30px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h3 style={{ margin: '0 0 10px 0', color: theme.text, fontSize: '20px' }}>Quick Actions</h3>
            
            {/* Action 1: Browse Courses */}
            <button onClick={() => navigate('/student/courses')} style={{ padding: '15px', backgroundColor: isDarkMode ? '#374151' : '#f8fafc', color: theme.text, border: `1px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px', fontWeight: 'bold', transition: '0.2s' }}>
              <span style={{ fontSize: '20px' }}>🔍</span> Browse Course Catalog
            </button>

            {/* Action 2: Show Actual Certificate */}
            <button onClick={() => setShowCertificate(true)} style={{ padding: '15px', backgroundColor: isDarkMode ? '#374151' : '#f8fafc', color: theme.text, border: `1px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px', fontWeight: 'bold', transition: '0.2s' }}>
              <span style={{ fontSize: '20px' }}>📜</span> View My Certificate
            </button>
            
            {/* Action 3: Replaced Settings with Live Classes (From your Synopsis) */}
            <button onClick={() => window.open('https://www.youtube.com/embed/dQw4w9WgXcQ', '_blank')} style={{ padding: '15px', backgroundColor: isDarkMode ? '#374151' : '#f8fafc', color: theme.text, border: `1px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px', fontWeight: 'bold', transition: '0.2s' }}>
              <span style={{ fontSize: '20px' }}>🔴</span> Join Live Class (Demo)
            </button>
          </div>

        </div>
      </div>

      <AITutor />

      {/* Renders the Certificate Component if the button is clicked */}
      {showCertificate && (
        <Certificate 
          courseName="React Bootcamp (Completed)" 
          studentName="Student" 
          onClose={() => setShowCertificate(false)} 
        />
      )}
    </div>
  );
};

export default StudentHome;