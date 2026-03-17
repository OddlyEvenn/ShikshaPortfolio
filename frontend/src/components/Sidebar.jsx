import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, LogOut, FileText } from 'lucide-react';

const Sidebar = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} />, roles: ['volunteer', 'teacher', 'mentor', 'admin'] },
        { name: 'Students', path: '/students', icon: <Users size={20} />, roles: ['volunteer', 'teacher', 'mentor', 'admin'] },
        { name: 'Submissions', path: '/submissions', icon: <BookOpen size={20} />, roles: ['volunteer', 'teacher', 'mentor', 'admin'] },
        { name: 'Analytics', path: '/analytics', icon: <FileText size={20} />, roles: ['admin'] },
    ];

    const filteredItems = navItems.filter(item => item.roles.includes(user.role));

    return (
        <div className="sidebar">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={28} />
                Shiksha
            </h2>

            <div style={{ marginBottom: '2.5rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>
                <p style={{ fontSize: '0.75rem', opacity: 0.6, marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>User Portal</p>
                <p style={{ fontWeight: '600', fontSize: '1rem' }}>{user.name}</p>
                <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.8, color: 'var(--secondary)', fontWeight: '700' }}>{user.role}</p>
            </div>
            <nav style={{ flex: 1 }}>
                {filteredItems.map(item => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem',
                            borderRadius: '0.375rem',
                            textDecoration: 'none',
                            color: 'white',
                            backgroundColor: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                            marginBottom: '0.5rem'
                        })}
                    >
                        {item.icon}
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <button onClick={handleLogout} className="btn" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                backgroundColor: 'transparent',
                color: 'white',
                paddingLeft: '0.75rem',
                marginTop: 'auto'
            }}>
                <LogOut size={20} />
                Logout
            </button>
        </div>
    );
};

export default Sidebar;
