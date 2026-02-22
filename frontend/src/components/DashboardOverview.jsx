import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, BookOpen, CheckCircle, FileText } from 'lucide-react';

const DashboardOverview = ({ user }) => {
    const [stats, setStats] = useState({ students: 0, portfolios: 0 });
    const [recentSubmissions, setRecentSubmissions] = useState([]);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [studentsRes, submissionsRes] = await Promise.all([
                api.get('/students'),
                api.get('/submissions')
            ]);
            setStats({
                students: studentsRes.data.length,
                portfolios: submissionsRes.data.filter(s => s.portfolio_pdf_url).length
            });
            setRecentSubmissions(submissionsRes.data.slice(0, 5));
        } catch (err) {
            console.error('Error fetching dashboard stats:', err);
        }
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Welcome, {user.name}</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', borderLeft: '4px solid var(--primary)' }}>
                    <div style={{ padding: '1rem', background: 'rgba(13, 148, 136, 0.1)', borderRadius: '1rem', color: 'var(--primary)' }}>
                        <Users size={32} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.025em' }}>Total Students</p>
                        <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: '800' }}>{stats.students}</h2>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', borderLeft: '4px solid var(--secondary)' }}>
                    <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '1rem', color: 'var(--secondary)' }}>
                        <CheckCircle size={32} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.025em' }}>Portfolios Ready</p>
                        <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: '800' }}>{stats.portfolios}</h2>
                    </div>
                </div>
            </div>
            <div className="card">
                <h3>Recent Activity</h3>
                <div style={{ marginTop: '1.5rem' }}>
                    {recentSubmissions.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {recentSubmissions.map(sub => (
                                <div key={sub.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ padding: '0.5rem', background: '#f1f5f9', borderRadius: '0.25rem' }}>
                                            <FileText size={20} color="var(--primary)" />
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: '600', margin: 0 }}>{sub.student_name}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{new Date(sub.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '9999px',
                                        background: sub.portfolio_pdf_url ? 'rgba(16, 185, 129, 0.1)' : 'rgba(234, 179, 8, 0.1)',
                                        color: sub.portfolio_pdf_url ? 'var(--success)' : '#854d0e'
                                    }}>
                                        {sub.portfolio_pdf_url ? 'Completed' : 'Processing'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>No recent activity found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
