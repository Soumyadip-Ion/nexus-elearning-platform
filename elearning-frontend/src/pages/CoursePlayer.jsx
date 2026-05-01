import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CoursePlayer = () => {
  const { id } = useParams(); // Grabs the course ID from the URL
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Dummy curriculum data just to make the UI look professional for now
  const dummyLessons = [
    { id: 1, title: 'Introduction & Setup', duration: '12:45', completed: true },
    { id: 2, title: 'Core Concepts Explained', duration: '24:10', completed: false },
    { id: 3, title: 'Building Your First Project', duration: '45:00', completed: false },
    { id: 4, title: 'Advanced Techniques', duration: '30:20', completed: false },
    { id: 5, title: 'Final Review & Quiz', duration: '15:00', completed: false },
  ];

  useEffect(() => {
    const fetchCourseDetails = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        // Fetching the specific course details using the ID from the URL
        const response = await axios.get('http://localhost:5000/api/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Find the specific course from the array
        const courses = response.data.courses || response.data;
        const currentCourse = courses.find(c => c._id === id);
        
        if (currentCourse) {
          setCourse(currentCourse);
        } else {
          setError('Course not found.');
        }
      } catch (err) {
        setError('Failed to load course details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [id, navigate]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px', fontSize: '18px' }}>Loading classroom...</div>;
  if (error) return <div style={{ textAlign: 'center', marginTop: '50px', color: '#dc2626' }}>{error}</div>;

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f8fafc', margin: '-20px' }}>
      
      {/* LEFT SIDE: Video Player Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ backgroundColor: '#1f2937', color: 'white', padding: '15px 20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button onClick={() => navigate('/student/my-courses')} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '24px' }}>
            ←
          </button>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '500' }}>{course.title}</h2>
        </div>

        {/* Video Placeholder */}
        <div style={{ backgroundColor: '#000', width: '100%', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4b5563' }}>
           <div style={{ textAlign: 'center' }}>
             <div style={{ fontSize: '60px', marginBottom: '10px' }}>▶️</div>
             <p>Video Player Integration Goes Here</p>
           </div>
        </div>

        {/* Course Info */}
        <div style={{ padding: '30px', flex: 1, overflowY: 'auto' }}>
          <span style={{ backgroundColor: '#e0e7ff', color: '#4338ca', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
            {course.category}
          </span>
          <h1 style={{ color: '#0f172a', marginTop: '15px', marginBottom: '10px' }}>Module 2: Core Concepts Explained</h1>
          <p style={{ color: '#475569', lineHeight: '1.6', fontSize: '16px' }}>{course.description}</p>
        </div>
      </div>

      {/* RIGHT SIDE: Curriculum Sidebar */}
      <div style={{ width: '350px', backgroundColor: 'white', borderLeft: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: 0, color: '#0f172a' }}>Course Curriculum</h3>
          <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '14px' }}>20% Completed</p>
        </div>
        
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {dummyLessons.map((lesson, index) => (
            <div 
              key={lesson.id} 
              style={{ 
                padding: '15px 20px', 
                borderBottom: '1px solid #f1f5f9', 
                cursor: 'pointer',
                backgroundColor: lesson.id === 2 ? '#f8fafc' : 'white',
                borderLeft: lesson.id === 2 ? '3px solid #3b82f6' : '3px solid transparent',
                transition: 'background-color 0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: lesson.completed ? '#10b981' : '#cbd5e1' }}>
                    {lesson.completed ? '✅' : '⭕'}
                  </span>
                  <div>
                    <p style={{ margin: 0, color: lesson.id === 2 ? '#0f172a' : '#475569', fontWeight: lesson.id === 2 ? '600' : '400', fontSize: '14px' }}>
                      {index + 1}. {lesson.title}
                    </p>
                    <p style={{ margin: '5px 0 0 0', color: '#94a3b8', fontSize: '12px' }}>{lesson.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CoursePlayer;