import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import all your pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import AddCourse from './pages/AddCourse';
import StudentDashboard from './pages/StudentDashboard';
import MyCourses from './pages/MyCourses';
import CoursePlayer from './pages/CoursePlayer';
import Checkout from './pages/Checkout';

function App() {
  return (
    <BrowserRouter>
      {/* We removed the global padding and title so the Landing Page can go full-screen */}
      <div style={{ fontFamily: 'sans-serif' }}>
        <Routes>
          {/* The new Landing Page is now the front door */}
          <Route path="/" element={<LandingPage />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/add-course" element={<AddCourse />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/my-courses" element={<MyCourses />} />
          <Route path="/student/course-player/:id" element={<CoursePlayer />} />
          <Route path="/student/checkout/:id" element={<Checkout />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;