import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Upload, FileText, CheckCircle, RefreshCcw } from 'lucide-react';

const Submissions = () => {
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

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Submissions</h1>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3>New Submission</h3>
                <form onSubmit={handleFileUpload} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                    <div className="form-group" style={{ flex: 1 }}>
                        <label>Select Student</label>
                        <select
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.375rem', border: '1px solid var(--border)' }}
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
                    <div className="form-group" style={{ flex: 1 }}>
                        <label>Writing Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setUploadData({ ...uploadData, file: e.target.files[0] })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={uploading}>
                        {uploading ? 'Processing AI...' : 'Upload & Process'}
                    </button>
                </form>
            </div>

            {previewSubmission && (
                <div className="card" style={{ marginBottom: '2rem', border: '2px solid var(--primary)' }}>
                    <h3>AI Preview & Edit</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div>
                            <p><strong>Original Extraction:</strong></p>
                            <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.5rem', height: '200px', overflowY: 'auto' }}>
                                {previewSubmission.original_text}
                            </div>
                        </div>
                        <div>
                            <p><strong>AI Improved Text (Editable):</strong></p>
                            <textarea
                                style={{ width: '100%', height: '200px', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
                                value={previewSubmission.ai_improved_text}
                                onChange={(e) => setPreviewSubmission({ ...previewSubmission, ai_improved_text: e.target.value })}
                            />
                        </div>
                    </div>
                    <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button className="btn" style={{ background: '#e2e8f0' }} onClick={() => setPreviewSubmission(null)}>Cancel</button>
                        <button className="btn btn-primary" onClick={() => handleFinalize(previewSubmission.id, previewSubmission.ai_improved_text)}>
                            <CheckCircle size={18} style={{ marginRight: '0.5rem' }} />
                            Generate Portfolio PDF
                        </button>
                    </div>
                </div>
            )}

            <div className="card">
                <h3>Submission Library</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem' }}>Student</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submissions.map(sub => (
                            <tr key={sub.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{sub.student_name}</td>
                                <td style={{ padding: '1rem' }}>{new Date(sub.created_at).toLocaleDateString()}</td>
                                <td style={{ padding: '1rem' }}>
                                    {sub.portfolio_pdf_url ? (
                                        <a href={`http://localhost:5000${sub.portfolio_pdf_url}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '0.875rem', textDecoration: 'none' }}>
                                            <FileText size={16} style={{ marginRight: '0.4rem' }} />
                                            Download PDF
                                        </a>
                                    ) : (
                                        <span style={{ color: 'var(--text-muted)' }}>Processing...</span>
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
