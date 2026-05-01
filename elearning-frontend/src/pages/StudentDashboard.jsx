import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // --- NEW: Role Detection Logic ---
  const getUserRole = () => {
    const token = localStorage.getItem('token');
    if (!token) return 'student';
    try {
      // Decodes the JWT payload to see if user is 'admin' or 'instructor'
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role;
    } catch (e) {
      return 'student';
    }
  };
  const role = getUserRole();
  const isPrivileged = role === 'admin' || role === 'instructor';

  useEffect(() => {
    const fetchCourses = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await axios.get('http://localhost:5000/api/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCourses(response.data.courses || response.data);
      } catch (err) {
        setError('Failed to load courses. ' + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <div>
          <h2 style={{ color: '#1f2937', margin: 0 }}>My Learning Portal</h2>
          {isPrivileged && <p style={{ color: '#4f46e5', margin: '5px 0 0 0', fontSize: '12px', fontWeight: 'bold' }}>Logged in as {role.toUpperCase()}</p>}
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* THE MAGIC BUTTON: Shows only for Admin/Instructor */}
          {isPrivileged && (
            <button 
              onClick={() => navigate('/admin')} 
              style={{ padding: '8px 16px', backgroundColor: '#1f2937', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              ⚙️ Command Center
            </button>
          )}

          <button onClick={() => navigate('/student/my-courses')} style={{ padding: '8px 16px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            My Courses
          </button>
          <button onClick={handleLogout} style={{ padding: '8px 16px', backgroundColor: '#f3f4f6', color: '#ef4444', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Logout
          </button>
        </div>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', fontSize: '18px' }}>Loading available courses...</p>
      ) : error ? (
        <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '15px', borderRadius: '4px', textAlign: 'center' }}>{error}</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {courses.map((course) => (
            <div key={course._id} style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
              
              {/* Thumbnail Image Logic */}
              <div style={{ height: '150px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                {course.thumbnail ? (
                  <img src={`http://localhost:5000/uploads/${course.thumbnail}`} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontSize: '40px' }}>📚</span>
                )}
              </div>

              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <h3 style={{ margin: 0, color: '#1f2937', fontSize: '18px' }}>{course.title}</h3>
                  <span style={{ backgroundColor: '#f3f4f6', color: '#4b5563', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                    {course.category}
                  </span>
                </div>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '20px', flex: 1 }}>{course.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#10b981' }}>
                    {course.price === 0 || course.price === '0' ? 'Free' : `₹${course.price}`}
                  </span>
                  <button 
                    onClick={() => navigate(`/student/checkout/${course._id}`)}
                    style={{ padding: '8px 16px', backgroundColor: '#1f2937', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;