
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProblemStatements from './pages/ProblemStatements';
import SubmitPS from './pages/SubmitPS';
import ReviewApprovals from './pages/ReviewApprovals';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import { User } from './types';

// Simple Auth Context Logic
export const AuthContext = React.createContext<{
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
} | undefined>(undefined);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  // Check for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('inCampUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string) => {
    const mockUser: User = {
      id: '1',
      name: 'Dr. Sarah Wilson',
      role: 'Department Admin',
      email: email,
      department: 'Computer Science & Engineering',
      facultyId: 'FAC-CSE-001',
      institution: 'Global Institute of Technology'
    };
    setUser(mockUser);
    localStorage.setItem('inCampUser', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('inCampUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route
            path="/"
            element={user ? <Layout /> : <Navigate to="/login" />}
          >
            <Route index element={<Dashboard />} />
            <Route path="problem-statements" element={<ProblemStatements />} />
            <Route path="submit" element={<SubmitPS />} />
            <Route path="reviews" element={<ReviewApprovals />} />
            <Route path="messages" element={<Messages />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
};

export default App;
