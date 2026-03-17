import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Sidebar from './components/Sidebar';
import Students from './components/Students';
import Submissions from './components/Submissions';
import DashboardOverview from './components/DashboardOverview';
import Analytics from './components/Analytics';

function App() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

    const ProtectedRoute = ({ children }) => {
        if (!user) return <Navigate to="/login" />;
        return (
            <div className="dashboard-layout">
                <Sidebar user={user} setUser={setUser} />
                <div className="main-content">
                    {children}
                </div>
            </div>
        );
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} />
                <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />

                {/* Protected Dashboard Routes */}
                <Route path="/dashboard" element={<ProtectedRoute><DashboardOverview user={user} /></ProtectedRoute>} />
                <Route path="/students" element={<ProtectedRoute><Students user={user} /></ProtectedRoute>} />
                <Route path="/submissions" element={<ProtectedRoute><Submissions user={user} /></ProtectedRoute>} />
                <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            </Routes>
        </Router>
    );
}

export default App;
