import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your pages
import LandingPage from './pages/LandingPage'; 
import StudentHome from './pages/StudentHome'; // NEW: The Welcome Dashboard
import StudentDashboard from './pages/StudentDashboard'; // The Course Grid
import Login from './pages/Login'; 
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        {/* Step 1: Pre-Login Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Step 2: Post-Login Student Home (Overview) */}
        <Route path="/student" element={<StudentHome />} />
        
        {/* Step 3: The Course Catalog / Store */}
        <Route path="/student/courses" element={<StudentDashboard />} />
        
        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}

export default App;