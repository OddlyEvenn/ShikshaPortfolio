import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Cpu, FileCheck, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="landing-nav">
                <div className="logo">
                    <BookOpen size={28} />
                    <span>Shiksha</span>
                </div>
                <div className="nav-links">
                    <Link to="/login" className="nav-link">Login</Link>
                    <Link to="/register" className="btn btn-primary">Sign Up</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero">
                <div className="hero-content">
                    <h1>Empowering Students Through AI-Enhanced Literacy</h1>
                    <p>Shiksha helps volunteers transform student writing into professional portfolios, bridging the gap between potential and opportunity.</p>
                    <div className="hero-btns">
                        <Link to="/register" className="btn btn-primary btn-lg">
                            Get Started
                            <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                        </Link>
                        <a href="#features" className="btn btn-outline btn-lg">Learn More</a>
                    </div>
                </div>
                <div className="hero-image">
                    {/* A soft illustration or abstract pattern would go here */}
                    <div className="hero-blob"></div>
                </div>
            </header>

            {/* Features Section */}
            <section id="features" className="features">
                <h2 className="section-title">How Shiksha Works</h2>
                <div className="feature-grid">
                    <div className="feature-card">
                        <div className="feature-icon"><Users size={32} /></div>
                        <h3>Student Centric</h3>
                        <p>Dedicated tools for volunteers to manage students and track their growth journey over time.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><Cpu size={32} /></div>
                        <h3>AI text Processing</h3>
                        <p>State-of-the-art AI extracts and polishes handwritten student work while preserving their original voice.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><FileCheck size={32} /></div>
                        <h3>Professional Portfolios</h3>
                        <p>Generate standardized, beautiful PDFs that showcase student achievements to mentors and admins.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <p>&copy; 2026 Shiksha Initiative. Built for NGOs and Educators.</p>
            </footer>

            <style>{`
        .landing-page {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        .landing-nav {
          height: 80px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-link {
          text-decoration: none;
          color: var(--text-main);
          font-weight: 600;
        }
        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          padding: 4rem 0;
          align-items: center;
        }
        .hero-content h1 {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--sidebar-bg);
          font-weight: 900;
        }
        .hero-content p {
          font-size: 1.25rem;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }
        .hero-btns {
          display: flex;
          gap: 1rem;
        }
        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.125rem;
        }
        .btn-outline {
          background: transparent;
          border: 2px solid var(--border);
          color: var(--text-main);
        }
        .btn-outline:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        .hero-image {
          position: relative;
          height: 400px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .hero-blob {
          width: 80%;
          height: 80%;
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          opacity: 0.1;
          animation: morph 20s linear infinite alternate;
        }
        @keyframes morph {
          0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          100% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; }
        }
        .features {
          padding: 6rem 0;
        }
        .section-title {
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 4rem;
          color: var(--sidebar-bg);
        }
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .feature-card {
          padding: 2.5rem;
          background: white;
          border-radius: 1.5rem;
          border: 1px solid var(--border);
          transition: all 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.05);
          border-color: var(--primary);
        }
        .feature-icon {
          color: var(--primary);
          background: var(--accent);
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 1rem;
          margin-bottom: 1.5rem;
        }
        .feature-card h3 {
          margin-bottom: 1rem;
          font-size: 1.25rem;
        }
        .feature-card p {
          color: var(--text-muted);
          line-height: 1.6;
        }
        .landing-footer {
          padding: 4rem 0;
          text-align: center;
          border-top: 1px solid var(--border);
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        /* Responsive */
        @media (max-width: 968px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }
          .hero-content h1 { font-size: 2.5rem; }
          .hero-btns { justify-content: center; }
          .feature-grid { grid-template-columns: 1fr; }
          .hero-image { display: none; }
        }
      `}</style>
        </div>
    );
};

export default Home;
