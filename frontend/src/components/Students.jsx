import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { UserPlus, Search } from 'lucide-react';

const Students = ({ user }) => {
    const [students, setStudents] = useState([]);
    const [classes, setClasses] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', class_id: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [studentsRes, classesRes] = await Promise.all([
                api.get('/students'),
                api.get('/classes')
            ]);
            setStudents(studentsRes.data);
            setClasses(classesRes.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching data:', err);
            setLoading(false);
        }
    };

    const handleAddStudent = async (e) => {
        e.preventDefault();
        try {
            await api.post('/students', newStudent);
            setNewStudent({ name: '', class_id: '' });
            setShowAddForm(false);
            fetchData();
        } catch (err) {
            console.error('Error adding student:', err);
        }
    };

    if (loading) return <div>Loading...</div>;

    const canManageStudents = user && user.role === 'admin';

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Students</h1>
                {canManageStudents && (
                    <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
                        <UserPlus size={18} style={{ marginRight: '0.5rem' }} />
                        Add Student
                    </button>
                )}
            </div>

            {canManageStudents && showAddForm && (
                <div className="card" style={{ marginBottom: '2.5rem', border: '1px solid var(--primary)', backgroundColor: 'rgba(13, 148, 136, 0.02)' }}>
                    <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Add New Student</h3>
                    <form onSubmit={handleAddStudent} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end' }}>
                        <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                            <label>Student Name</label>
                            <input
                                type="text"
                                placeholder="Enter full name"
                                value={newStudent.name}
                                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                            <label>Class</label>
                            <select
                                value={newStudent.class_id}
                                onChange={(e) => setNewStudent({ ...newStudent, class_id: e.target.value })}
                                required
                            >
                                <option value="">Select a Class</option>
                                {classes.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Save Student</button>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', background: '#f8fafc' }}>
                            <th style={{ padding: '1.25rem' }}>Name</th>
                            <th style={{ padding: '1.25rem' }}>Class</th>
                            <th style={{ padding: '1.25rem' }}>Added On</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(student => (
                            <tr key={student.id} style={{ transition: 'background 0.2s' }}>
                                <td style={{ padding: '1.25rem', fontWeight: '600' }}>{student.name}</td>
                                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>
                                    <span style={{ background: 'var(--accent)', color: 'var(--secondary)', padding: '0.25rem 0.5rem', borderRadius: '0.5rem', fontSize: '0.75rem', fontWeight: '700' }}>
                                        {student.class_name}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{new Date(student.created_at).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Students;
