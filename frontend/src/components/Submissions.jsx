import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Upload, FileText, CheckCircle, RefreshCcw } from 'lucide-react';

const Submissions = ({ user }) => {
    const [submissions, setSubmissions] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploadData, setUploadData] = useState({ student_id: '', file: null });
    const [uploading, setUploading] = useState(false);
    const [previewSubmission, setPreviewSubmission] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [subRes, stuRes] = await Promise.all([
                api.get('/submissions'),
                api.get('/students')
            ]);
            setSubmissions(subRes.data);
            setStudents(stuRes.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching data:', err);
            setLoading(false);
        }
    };

    const handleFileUpload = async (e) => {
        e.preventDefault();
        if (!uploadData.file || !uploadData.student_id) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('student_id', uploadData.student_id);
        formData.append('writing_image', uploadData.file);

        try {
            const res = await api.post('/submissions/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setPreviewSubmission(res.data);
            setUploadData({ student_id: '', file: null });
            setUploading(false);
        } catch (err) {
            console.error('Upload failed:', err);
            setUploading(false);
        }
    };

    const handleFinalize = async (submissionId, improvedText) => {
        try {
            await api.post(`/submissions/${submissionId}/finalize`, { improved_text: improvedText });
            setPreviewSubmission(null);
            fetchData();
        } catch (err) {
            console.error('Finalization failed:', err);
        }
    };

    if (loading) return <div>Loading...</div>;

    const canEdit = user && ['volunteer', 'teacher', 'admin'].includes(user.role);
    const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
    const baseUrl = rawBaseUrl.endsWith('/api') ? rawBaseUrl.slice(0, -4) : rawBaseUrl;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Submissions</h1>
            </div>

            {canEdit && (
                <div className="card" style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{ marginTop: 0, marginBottom: '1.25rem' }}>New Submission</h3>
                    <form onSubmit={handleFileUpload} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end' }}>
                        <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                            <label>Select Student</label>
                            <select
                                value={uploadData.student_id}
                                onChange={(e) => setUploadData({ ...uploadData, student_id: e.target.value })}
                                required
                            >
                                <option value="">Select a Student</option>
                                {students.map(s => (
                                    <option key={s.id} value={s.id}>{s.name} ({s.class_name})</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                            <label>Writing Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                style={{ padding: '0.5rem' }}
                                onChange={(e) => setUploadData({ ...uploadData, file: e.target.files[0] })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={uploading}>
                            {uploading ? (
                                <>
                                    <RefreshCcw size={18} className="spin" style={{ marginRight: '0.5rem' }} />
                                    AI Processing...
                                </>
                            ) : (
                                <>
                                    <Upload size={18} style={{ marginRight: '0.5rem' }} />
                                    Upload & Process
                                </>
                            )}
                        </button>
                    </form>
                </div>
            )}

            {canEdit && previewSubmission && (
                <div className="card" style={{ marginBottom: '2.5rem', border: '2px solid var(--primary)', background: 'rgba(13, 148, 136, 0.02)' }}>
                    <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>AI Preview & Refinement</h3>
                    <div className="submissions-preview" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div>
                            <p style={{ fontWeight: '700', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>ORIGINAL EXTRACTION</p>
                            <div style={{ padding: '1.5rem', background: '#ffffff', border: '1px solid var(--border)', borderRadius: '0.75rem', height: '250px', overflowY: 'auto', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                {previewSubmission.original_text}
                            </div>
                        </div>
                        <div>
                            <p style={{ fontWeight: '700', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>AI IMPROVED VERSION (EDITABLE)</p>
                            <textarea
                                style={{ width: '100%', height: '250px', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid var(--primary)', fontSize: '0.95rem', lineHeight: '1.6' }}
                                value={previewSubmission.ai_improved_text}
                                onChange={(e) => setPreviewSubmission({ ...previewSubmission, ai_improved_text: e.target.value })}
                            />
                        </div>
                    </div>
                    <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button className="btn" style={{ background: '#e2e8f0', color: 'var(--text-main)' }} onClick={() => setPreviewSubmission(null)}>Discard</button>
                        <button className="btn btn-primary" onClick={() => handleFinalize(previewSubmission.id, previewSubmission.ai_improved_text)}>
                            <CheckCircle size={18} style={{ marginRight: '0.5rem' }} />
                            Finalize Portfolio
                        </button>
                    </div>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <h3 style={{ padding: '1.5rem 1.5rem 0 1.5rem', marginTop: 0 }}>Submission Library</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', background: '#f8fafc' }}>
                            <th style={{ padding: '1.25rem' }}>Student Name</th>
                            <th style={{ padding: '1.25rem' }}>Date Processed</th>
                            <th style={{ padding: '1.25rem', textAlign: 'right' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submissions.map(sub => (
                            <tr key={sub.id} style={{ transition: 'background 0.2s' }}>
                                <td style={{ padding: '1.25rem', fontWeight: '600' }}>{sub.student_name}</td>
                                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{new Date(sub.created_at).toLocaleDateString()}</td>
                                <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                                    {sub.portfolio_pdf_url ? (
                                        <a href={`${baseUrl}${sub.portfolio_pdf_url}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '0.75rem', padding: '0.5rem 1rem' }}>
                                            <FileText size={16} style={{ marginRight: '0.4rem' }} />
                                            View Portfolio
                                        </a>
                                    ) : (
                                        <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '700', textTransform: 'uppercase' }}>In Queue</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Submissions;
