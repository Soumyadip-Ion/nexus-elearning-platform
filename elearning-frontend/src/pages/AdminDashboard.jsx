import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // Fetching all courses to display in the admin table
        const response = await axios.get('http://localhost:5000/api/courses');
        setCourses(response.data.courses || response.data);
      } catch (error) {
        console.error("Failed to fetch courses", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleDelete = async (courseId) => {
    // Add a confirmation pop-up so admins don't delete courses by accident!
    if (!window.confirm('Are you sure you want to delete this course? This cannot be undone.')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Instantly remove the deleted course from the screen
      setCourses(courses.filter(course => course._id !== courseId));
      alert('Course deleted successfully.');
    } catch (error) {
      alert('Failed to delete course. ' + (error.response?.data?.message || ''));
    }
  };
  // Simulated Analytics for the presentation
  const totalRevenue = courses.reduce((acc, course) => acc + (Number(course.price) * 12), 0); // Assuming 12 sales per course for demo
  const totalStudents = courses.length * 12;

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', backgroundColor: 'white', padding: '20px 30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <div>
          <h2 style={{ color: '#0f172a', margin: 0, fontSize: '24px' }}>Instructor Command Center</h2>
          <p style={{ color: '#64748b', margin: '5px 0 0 0', fontSize: '14px' }}>Manage your courses and view platform analytics.</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={() => navigate('/admin/add-course')} style={{ padding: '10px 20px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)' }}>
            + Create New Course
          </button>
          <button onClick={handleLogout} style={{ padding: '10px 20px', backgroundColor: '#f1f5f9', color: '#ef4444', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      {/* Analytics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '4px solid #4f46e5' }}>
          <p style={{ color: '#64748b', margin: '0 0 10px 0', fontSize: '14px', fontWeight: '600' }}>TOTAL COURSES</p>
          <h3 style={{ margin: 0, fontSize: '32px', color: '#0f172a' }}>{courses.length}</h3>
        </div>
        <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '4px solid #10b981' }}>
          <p style={{ color: '#64748b', margin: '0 0 10px 0', fontSize: '14px', fontWeight: '600' }}>ACTIVE STUDENTS</p>
          <h3 style={{ margin: 0, fontSize: '32px', color: '#0f172a' }}>{totalStudents}</h3>
        </div>
        <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '4px solid #f59e0b' }}>
          <p style={{ color: '#64748b', margin: '0 0 10px 0', fontSize: '14px', fontWeight: '600' }}>TOTAL REVENUE</p>
          <h3 style={{ margin: 0, fontSize: '32px', color: '#0f172a' }}>₹{totalRevenue.toLocaleString()}</h3>
        </div>
      </div>

      {/* Course Management Table */}
      <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <div style={{ padding: '20px 30px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
          <h3 style={{ margin: 0, color: '#0f172a', fontSize: '18px' }}>Published Courses</h3>
        </div>
        
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading database...</div>
        ) : courses.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No courses published yet. Click "Create New Course" to start!</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '14px' }}>
                  <th style={{ padding: '15px 30px', fontWeight: '600' }}>Course Title</th>
                  <th style={{ padding: '15px 30px', fontWeight: '600' }}>Category</th>
                  <th style={{ padding: '15px 30px', fontWeight: '600' }}>Price</th>
                  <th style={{ padding: '15px 30px', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id} style={{ borderBottom: '1px solid #e2e8f0', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <td style={{ padding: '15px 30px', color: '#0f172a', fontWeight: '500' }}>{course.title}</td>
                    <td style={{ padding: '15px 30px' }}>
                      <span style={{ backgroundColor: '#e0e7ff', color: '#4338ca', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                        {course.category}
                      </span>
                    </td>
                    <td style={{ padding: '15px 30px', color: '#10b981', fontWeight: '600' }}>
                      {course.price === 0 || course.price === '0' ? 'Free' : `₹${course.price}`}
                    </td>
                    <td style={{ padding: '15px 30px', textAlign: 'right' }}>
                     <button 
                        onClick={() => handleDelete(course._id)}
                        style={{ padding: '6px 12px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;