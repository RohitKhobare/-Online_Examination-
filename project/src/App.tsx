import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ExamProvider } from './contexts/ExamContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/Dashboard';
import ExamInterface from './components/exam/ExamInterface';
import Results from './components/Results';
import AdminPanel from './components/admin/AdminPanel';

function App() {
  return (
    <AuthProvider>
      <ExamProvider>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/exam/:examId" element={<ExamInterface />} />
            <Route path="/results" element={<Results />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </div>
      </ExamProvider>
    </AuthProvider>
  );
}

export default App;