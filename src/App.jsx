import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import StudentDashboard from './pages/StudentDashboard';
import TNPDashboard from './pages/TNPDashboard';
import Matchmaker from './pages/Matchmaker';
import Scheduler from './pages/Scheduler';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Student Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected TNP Routes */}
          <Route
            path="/tnp"
            element={
              <ProtectedRoute allowedRoles={['tnp']}>
                <TNPDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tnp/matchmaker"
            element={
              <ProtectedRoute allowedRoles={['tnp']}>
                <Matchmaker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tnp/scheduler"
            element={
              <ProtectedRoute allowedRoles={['tnp']}>
                <Scheduler />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
