import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Students from './components/Students';
import Submissions from './components/Submissions';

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
                <Route path="/login" element={user ? <Navigate to="/" /> : <Login setUser={setUser} />} />
                <Route path="/" element={<ProtectedRoute><div>Dashboard Overview Content</div></ProtectedRoute>} />
                <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
                <Route path="/submissions" element={<ProtectedRoute><Submissions /></ProtectedRoute>} />
                <Route path="/analytics" element={<ProtectedRoute><div>Analytics Page</div></ProtectedRoute>} />
            </Routes>
        </Router>
    );
}

export default App;
