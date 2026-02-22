import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Bar, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const Analytics = () => {
    const [data, setData] = useState({ studentsByClass: {}, portfolioStatus: { completed: 0, pending: 0 } });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const [studentsRes, submissionsRes] = await Promise.all([
                api.get('/students'),
                api.get('/submissions')
            ]);

            const classCounts = {};
            studentsRes.data.forEach(s => {
                classCounts[s.class_name] = (classCounts[s.class_name] || 0) + 1;
            });

            const completed = submissionsRes.data.filter(s => s.portfolio_pdf_url).length;
            const pending = submissionsRes.data.length - completed;

            setData({
                studentsByClass: classCounts,
                portfolioStatus: { completed, pending }
            });
            setLoading(false);
        } catch (err) {
            console.error('Error fetching analytics:', err);
            setLoading(false);
        }
    };

    const barData = {
        labels: Object.keys(data.studentsByClass),
        datasets: [
            {
                label: 'Students by Class',
                data: Object.values(data.studentsByClass),
                backgroundColor: 'rgba(13, 148, 136, 0.7)', // Teal
                borderRadius: 8,
            },
        ],
    };

    const pieData = {
        labels: ['Completed', 'Pending'],
        datasets: [
            {
                data: [data.portfolioStatus.completed, data.portfolioStatus.pending],
                backgroundColor: ['rgba(13, 148, 136, 0.7)', 'rgba(245, 158, 11, 0.7)'], // Teal and Amber
                borderColor: ['var(--primary)', 'var(--secondary)'],
                borderWidth: 1,
            },
        ],
    };
    if (loading) return <div>Loading analytics...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Analytics Dashboard</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3>Student Distribution (by Class)</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        {Object.keys(data.studentsByClass).length > 0 ? (
                            <Bar data={barData} options={{ maintainAspectRatio: false }} />
                        ) : (
                            <p>No student data available</p>
                        )}
                    </div>
                </div>

                <div className="card">
                    <h3>Portfolio Generation Status</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        {data.portfolioStatus.completed + data.portfolioStatus.pending > 0 ? (
                            <Pie data={pieData} />
                        ) : (
                            <p>No submission data available</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
