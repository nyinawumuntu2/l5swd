import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Cars from './pages/Cars';
import Slots from './pages/Slots';
import Records from './pages/Records';
import Payments from './pages/Payments';
import Report from './pages/Report';

// Akanyigo ko kurinda amapaji (Protected Route Wrapper)
// Gafasha kureba niba umushyitsi afite "token", niba ntayo afite ikamusubiza kuri Login
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Umuhanda ufungura bwa mbere */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Amapaji arinzwe (Protected Routes) */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/cars" 
          element={
            <ProtectedRoute>
              <Cars />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/slots" 
          element={
            <ProtectedRoute>
              <Slots />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/records" 
          element={
            <ProtectedRoute>
              <Records />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/payments" 
          element={
            <ProtectedRoute>
              <Payments />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/report" 
          element={
            <ProtectedRoute>
              <Report />
            </ProtectedRoute>
          } 
        />

        {/* Iyo umuhanda utazwi ufungutse */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;