import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <main className="kn-main" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="kn-card" style={{
                maxWidth: '600px',
                textAlign: 'center',
                padding: 'var(--kn-space-xl)',
                border: 'none',
                backgroundColor: 'transparent'
            }}>
                <h1 className="kn-h1" style={{ fontSize: '3.5rem', marginBottom: 'var(--kn-space-md)' }}>
                    Build a Resume That Gets Read.
                </h1>
                <p className="kn-text-lead" style={{ margin: '0 auto var(--kn-space-lg)' }}>
                    A premium, AI-assisted path to your next role. Clean design, effective structure, and data-driven insights.
                </p>
                <div style={{ display: 'flex', gap: 'var(--kn-space-md)', justifyContent: 'center' }}>
                    <button
                        className="kn-btn kn-btn--primary"
                        onClick={() => navigate('/builder')}
                        style={{ padding: '0 40px', height: '56px', fontSize: '18px' }}
                    >
                        Start Building
                    </button>
                    <button
                        className="kn-btn kn-btn--secondary"
                        onClick={() => navigate('/rb/01-problem')}
                        style={{ padding: '0 40px', height: '56px', fontSize: '18px' }}
                    >
                        View Build Track
                    </button>
                </div>
            </div>
        </main>
    );
};

export default HomePage;
