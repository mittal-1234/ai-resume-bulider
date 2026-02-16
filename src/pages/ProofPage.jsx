import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { STEPS } from '../constants';
import { CheckCircle, Circle, Copy, ArrowLeft } from 'lucide-react';

const CHECKLIST_ITEMS = [
    "All form sections save to localStorage",
    "Live preview updates in real-time",
    "Template switching preserves data",
    "Color theme persists after refresh",
    "ATS score calculates correctly",
    "Score updates live on edit",
    "Export buttons work (copy/download)",
    "Empty states handled gracefully",
    "Mobile responsive layout works",
    "No console errors on any page"
];

const ProofPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isGlobalProof = location.pathname === '/proof';

    // State for build track artifacts (8 steps)
    const [artifacts, setArtifacts] = useState(() => {
        try {
            const saved = localStorage.getItem('rb_artifacts');
            return saved ? JSON.parse(saved) : {};
        } catch (e) { return {}; }
    });

    // State for proof links (Lovable, GitHub, Deploy)
    const [links, setLinks] = useState(() => {
        try {
            const saved = localStorage.getItem('rb_final_submission');
            return saved ? JSON.parse(saved) : { lovable: '', github: '', deploy: '' };
        } catch (e) { return { lovable: '', github: '', deploy: '' }; }
    });

    // State for 10-point checklist
    const [checklist, setChecklist] = useState(() => {
        try {
            const saved = localStorage.getItem('rb_checklist_tests');
            return saved ? JSON.parse(saved) : Array(10).fill(false);
        } catch (e) { return Array(10).fill(false); }
    });

    // Listen for changes to sync across routes
    useEffect(() => {
        const handleStorage = () => {
            setArtifacts(JSON.parse(localStorage.getItem('rb_artifacts') || '{}'));
            setLinks(JSON.parse(localStorage.getItem('rb_final_submission') || '{"lovable":"","github":"","deploy":""}'));
            setChecklist(JSON.parse(localStorage.getItem('rb_checklist_tests') || '[]'));
        };
        window.addEventListener('storage', handleStorage);
        // Also sync on focus
        window.addEventListener('focus', handleStorage);
        return () => {
            window.removeEventListener('storage', handleStorage);
            window.removeEventListener('focus', handleStorage);
        };
    }, []);

    const updateLink = (key, value) => {
        const newLinks = { ...links, [key]: value };
        setLinks(newLinks);
        localStorage.setItem('rb_final_submission', JSON.stringify(newLinks));
    };

    const toggleChecklist = (index) => {
        const newChecklist = [...checklist];
        newChecklist[index] = !newChecklist[index];
        setChecklist(newChecklist);
        localStorage.setItem('rb_checklist_tests', JSON.stringify(newChecklist));
    };

    const isStepCompleted = (stepId) => {
        const val = artifacts[stepId];
        return val && typeof val === 'string' && val.trim().length > 0;
    };

    const isValidUrl = (url) => {
        try {
            new URL(url);
            return url.startsWith('http');
        } catch (_) {
            return false;
        }
    };

    const completedStepsCount = STEPS.filter(s => isStepCompleted(s.id)).length;
    const allStepsDone = completedStepsCount === STEPS.length;
    const allTestsDone = checklist.every(Boolean);
    const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deploy);

    const isShipped = allStepsDone && allTestsDone && allLinksValid;

    const handleCopySubmission = () => {
        const submission = `
------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deploy}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------
        `.trim();
        navigator.clipboard.writeText(submission);
        alert("Final Submission copied to clipboard!");
    };

    return (
        <div className="kn-app">
            {!isGlobalProof && (
                <header className="kn-top-bar" style={{ padding: '0 16px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--kn-border-subtle)', backgroundColor: '#FFF' }}>
                    <div className="kn-top-bar__project" style={{ fontWeight: 700, fontSize: '14px' }}>AI Resume Builder</div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <div className="kn-top-bar__progress" style={{ fontSize: '12px', opacity: 0.6 }}>Final Verification & Proof</div>
                        <div className={`kn-top-bar__status ${isShipped ? 'kn-top-bar__status--shipped' : 'kn-top-bar__status--in-progress'}`} style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            padding: '4px 8px',
                            borderRadius: '4px',
                            border: '1px solid',
                            borderColor: isShipped ? 'var(--kn-success)' : 'var(--kn-accent)',
                            color: isShipped ? 'var(--kn-success)' : 'var(--kn-accent)',
                            backgroundColor: isShipped ? 'rgba(74, 107, 82, 0.05)' : 'rgba(0, 105, 148, 0.05)'
                        }}>
                            {isShipped ? 'SHIPPED' : 'IN_PROGRESS'}
                        </div>
                    </div>
                </header>
            )}

            <div className="kn-context-header" style={{ padding: '32px 16px' }}>
                <h1 className="kn-h1">Proof & Submission</h1>
                <p className="kn-context-header__subtext">Complete the verification checklist and provide your project links to ship.</p>
            </div>

            <main className="kn-main" style={{ display: 'flex', gap: '24px', padding: '0 16px 40px' }}>
                <div className="kn-workspace" style={{ flex: 1, minWidth: 0 }}>
                    <div className="kn-card" style={{ marginBottom: '24px' }}>
                        <h3 className="kn-h3" style={{ marginBottom: '16px' }}>1. Build Track Progress</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '8px' }}>
                            {STEPS.map(step => (
                                <div key={step.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', border: '1px solid var(--kn-border-subtle)', borderRadius: '6px', opacity: isStepCompleted(step.id) ? 1 : 0.5 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {isStepCompleted(step.id) ? <CheckCircle size={14} color="var(--kn-success)" /> : <Circle size={14} color="#CCC" />}
                                        <span style={{ fontSize: '11px', fontWeight: 500 }}>Step {step.stepNumber}: {step.title}</span>
                                    </div>
                                    <Link to={`/rb/${step.id}`} className="kn-btn kn-btn--ghost" style={{ height: '24px', padding: '0 8px', fontSize: '10px' }}>Edit</Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="kn-card" style={{ marginBottom: '24px' }}>
                        <h3 className="kn-h3" style={{ marginBottom: '16px' }}>2. Quality Assurance Checklist</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {CHECKLIST_ITEMS.map((item, i) => (
                                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', cursor: 'pointer', padding: '10px', border: '1px solid var(--kn-border-subtle)', borderRadius: '6px', backgroundColor: checklist[i] ? 'rgba(74, 107, 82, 0.05)' : 'transparent' }}>
                                    <input type="checkbox" checked={checklist[i]} onChange={() => toggleChecklist(i)} style={{ width: '16px', height: '16px' }} />
                                    {item}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="kn-card">
                        <h3 className="kn-h3" style={{ marginBottom: '16px' }}>3. Project Artifacts</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="kn-field">
                                <label className="kn-label">Lovable Project URL</label>
                                <input type="text" className="kn-input" placeholder="https://lovable.dev/projects/..." value={links.lovable} onChange={(e) => updateLink('lovable', e.target.value)} />
                            </div>
                            <div className="kn-field">
                                <label className="kn-label">GitHub Repository URL</label>
                                <input type="text" className="kn-input" placeholder="https://github.com/..." value={links.github} onChange={(e) => updateLink('github', e.target.value)} />
                            </div>
                            <div className="kn-field">
                                <label className="kn-label">Live Deployment URL</label>
                                <input type="text" className="kn-input" placeholder="https://..." value={links.deploy} onChange={(e) => updateLink('deploy', e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="kn-panel" style={{ width: '300px', flexShrink: 0 }}>
                    <div className="kn-panel__section" style={{ padding: '24px', backgroundColor: '#FFF', border: '1px solid var(--kn-border-subtle)', borderRadius: '12px' }}>
                        <h2 className="kn-panel__title" style={{ fontSize: '14px' }}>Shipment Status</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
                            <div style={{ fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Build Steps</span>
                                <span style={{ fontWeight: 700, color: allStepsDone ? 'var(--kn-success)' : 'inherit' }}>{completedStepsCount}/8</span>
                            </div>
                            <div style={{ fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Checklist Tests</span>
                                <span style={{ fontWeight: 700, color: allTestsDone ? 'var(--kn-success)' : 'inherit' }}>{checklist.filter(Boolean).length}/10</span>
                            </div>
                            <div style={{ fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Artifact Verification</span>
                                <span style={{ fontWeight: 700, color: allLinksValid ? 'var(--kn-success)' : 'inherit' }}>{allLinksValid ? 'READY' : 'PENDING'}</span>
                            </div>
                        </div>

                        {isShipped ? (
                            <div style={{ marginTop: '32px', padding: '16px', backgroundColor: 'rgba(74, 107, 82, 0.05)', border: '1px solid var(--kn-success)', borderRadius: '8px', textAlign: 'center' }}>
                                <p style={{ color: 'var(--kn-success)', fontWeight: 700, margin: 0, fontSize: '13px' }}>Project 3 Shipped Successfully.</p>
                            </div>
                        ) : (
                            <div style={{ marginTop: '32px', padding: '12px', backgroundColor: '#F8F9FA', borderRadius: '8px', fontSize: '11px', color: '#666', lineHeight: 1.5 }}>
                                * Complete all 8 build steps, clear the 10-point checklist, and provide valid project links to enable final shipment.
                            </div>
                        )}

                        <button
                            className="kn-btn kn-btn--primary"
                            style={{ width: '100%', marginTop: '32px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                            disabled={!isShipped}
                            onClick={handleCopySubmission}
                        >
                            <Copy size={16} />
                            Copy Final Submission
                        </button>
                    </div>

                    <div style={{ marginTop: '16px', padding: '12px', opacity: 0.5, fontSize: '11px', lineHeight: 1.4 }}>
                        Once shipped, use the button above to copy the formatted submission for your KodNest dashboard.
                    </div>
                </aside>
            </main>

            <footer className="kn-proof-footer" style={{ padding: '24px 16px', borderTop: '1px solid var(--kn-border-subtle)', backgroundColor: '#FFF' }}>
                <button className="kn-btn kn-btn--secondary" onClick={() => navigate(`/rb/${STEPS[STEPS.length - 1].id}`)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ArrowLeft size={16} />
                    Back to Build Track
                </button>
            </footer>
        </div>
    );
};

export default ProofPage;
