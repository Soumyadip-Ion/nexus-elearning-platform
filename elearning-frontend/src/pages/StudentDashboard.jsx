import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AITutor from '../components/AITutor'; 
import Certificate from '../components/Certificate';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState([]); 
  
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [certificateCourse, setCertificateCourse] = useState(null);

  const [cartCount, setCartCount] = useState(parseInt(localStorage.getItem('cart')) || 0);
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => { localStorage.setItem('theme', isDarkMode ? 'dark' : 'light'); }, [isDarkMode]);
  useEffect(() => { localStorage.setItem('cart', cartCount); }, [cartCount]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) { navigate('/login'); return; }

      try {
        const [courseRes, notifyRes] = await Promise.all([
          axios.get('http://localhost:5000/api/courses', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:5000/api/notifications') 
        ]);
        setCourses(courseRes.data.courses || courseRes.data);
        setNotifications(notifyRes.data);
      } catch (err) {
        setError('Failed to load portal data.');
      } finally { setLoading(false); }
    };
    fetchData();
  }, [navigate]);

  const theme = {
    bg: isDarkMode ? '#111827' : '#f3e8ff',
    card: isDarkMode ? '#1f2937' : 'white',
    text: isDarkMode ? '#f9fafb' : '#1f2937',
    subText: isDarkMode ? '#9ca3af' : '#6b7280',
    header: isDarkMode ? '#1f2937' : 'white'
  };

  const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ backgroundColor: theme.bg, minHeight: '100vh', transition: '0.3s', paddingBottom: '50px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* HEADER */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '20px', paddingBottom: '20px' }}>
        <div style={{ backgroundColor: theme.header, padding: '15px 25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <h2 style={{ margin: 0, color: theme.text, fontSize: '24px' }}>My Learning Portal</h2>
            <input 
              type="text" 
              placeholder="Search by title..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '10px 20px', borderRadius: '25px', border: '1px solid #e5e7eb', outline: 'none', width: '280px', backgroundColor: isDarkMode ? '#374151' : '#f9fafb', color: theme.text }}
            />
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            
            <button onClick={() => setIsDarkMode(!isDarkMode)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>
              {isDarkMode ? '☀️' : '🌙'}
            </button>

            {/* NOTIFICATIONS */}
            <div style={{ position: 'relative' }}>
              <div style={{ cursor: 'pointer', position: 'relative' }} onClick={() => { setIsNotifOpen(!isNotifOpen); setIsCartOpen(false); }}>
                <span style={{ fontSize: '22px' }}>🔔</span>
                {notifications.length > 0 && <span style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: 'white', borderRadius: '50%', width: '16px', height: '16px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{notifications.length}</span>}
              </div>
              
              {isNotifOpen && (
                <div style={{ position: 'absolute', top: '40px', right: '-10px', width: '320px', backgroundColor: theme.card, borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`, zIndex: 200, padding: '15px', color: theme.text }}>
                  <h4 style={{ margin: '0 0 10px 0', borderBottom: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`, paddingBottom: '10px' }}>Notifications</h4>
                  {notifications.map(n => (
                    <div key={n.id} style={{ padding: '10px 0', fontSize: '13px', borderBottom: `1px solid ${isDarkMode ? '#374151' : '#f3f4f6'}` }}>
                      {n.type === 'promo' ? '🔥 ' : 'ℹ️ '} {n.message}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CART */}
            <div style={{ position: 'relative' }}>
              <div style={{ cursor: 'pointer', position: 'relative' }} onClick={() => { setIsCartOpen(!isCartOpen); setIsNotifOpen(false); }}>
                <span style={{ fontSize: '22px' }}>🛒</span>
                {cartCount > 0 && <span style={{ position: 'absolute', top: -4, right: -4, background: '#4f46e5', color: 'white', borderRadius: '50%', width: '16px', height: '16px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{cartCount}</span>}
              </div>

              {isCartOpen && (
                <div style={{ position: 'absolute', top: '40px', right: '-10px', width: '280px', backgroundColor: theme.card, borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`, zIndex: 200, padding: '20px', color: theme.text, textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 15px 0' }}>Your Cart</h4>
                  <div style={{ fontSize: '40px', marginBottom: '10px' }}>🛍️</div>
                  <p style={{ fontSize: '14px', color: theme.subText }}>You have <strong>{cartCount}</strong> items in your cart.</p>
                  <button onClick={() => navigate('/student/checkout/cart')} style={{ width: '100%', padding: '10px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>Proceed to Checkout</button>
                  <button onClick={() => setCartCount(0)} style={{ width: '100%', padding: '8px', backgroundColor: 'transparent', color: '#ef4444', border: 'none', fontSize: '12px', cursor: 'pointer', marginTop: '5px' }}>Clear Cart</button>
                </div>
              )}
            </div>

            {/* --- NEW HOME BUTTON --- */}
            <button 
              onClick={() => navigate('/student')} 
              style={{ padding: '8px 16px', backgroundColor: isDarkMode ? '#4b5563' : '#e2e8f0', color: theme.text, border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              🏠 Home
            </button>

            <button onClick={() => navigate('/student/my-courses')} style={{ padding: '8px 16px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>My Courses</button>
            <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} style={{ padding: '8px 16px', backgroundColor: isDarkMode ? '#374151' : '#f3f4f6', color: '#ef4444', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
          </div>
        </div>
      </div>

      {/* COURSE GRID */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px' }}>
        {loading ? <p style={{ textAlign: 'center', color: theme.text }}>Loading...</p> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
            {filteredCourses.map((course) => (
              <div key={course._id} style={{ backgroundColor: theme.card, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
                
                <div style={{ height: '160px', backgroundColor: isDarkMode ? '#374151' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  {course.thumbnail ? <img src={`http://localhost:5000/uploads/${course.thumbnail}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Course" /> : <span style={{ fontSize: '40px' }}>📚</span>}
                  
                  <button onClick={() => window.open('https://www.youtube.com/embed/dQw4w9WgXcQ', '_blank')} style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(0,0,0,0.7)', color: 'white', border: 'none', borderRadius: '20px', padding: '5px 12px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    ▶ Demo
                  </button>
                </div>

                <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                    <h3 style={{ margin: 0, color: theme.text, fontSize: '18px' }}>{course.title}</h3>
                    <span style={{ backgroundColor: isDarkMode ? '#374151' : '#f3f4f6', color: isDarkMode ? '#cbd5e1' : '#4b5563', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase' }}>{course.category}</span>
                  </div>
                  
                  <p style={{ color: theme.subText, fontSize: '14px', marginBottom: '20px', flex: 1, lineHeight: '1.5' }}>{course.description}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#10b981' }}>{course.price === 0 ? 'Free' : `₹${course.price}`}</span>
                    
                    <div style={{ display: 'flex', gap: '8px' }}>
                      
                      {course.price === 0 || course.price === '0' ? (
                        <button 
                          onClick={() => setCertificateCourse(course.title)} 
                          style={{ padding: '8px 16px', backgroundColor: '#fbbf24', color: '#92400e', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          🎓 Certificate
                        </button>
                      ) : (
                        <button 
                          onClick={() => setCartCount(c => c + 1)} 
                          style={{ padding: '8px 12px', backgroundColor: isDarkMode ? '#374151' : '#f3f4f6', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px' }} 
                          title="Add to Cart"
                        >
                          🛒
                        </button>
                      )}

                      <button onClick={() => navigate(`/student/checkout/${course._id}`)} style={{ padding: '8px 16px', backgroundColor: '#1f2937', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Enroll Now
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      <AITutor />

      {certificateCourse && (
        <Certificate 
          courseName={certificateCourse} 
          studentName="Soumyadip" 
          onClose={() => setCertificateCourse(null)} 
        />
      )}

    </div>
  );
};

export default StudentDashboard;