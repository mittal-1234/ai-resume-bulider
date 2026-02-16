import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [artifacts, setArtifacts] = useState(() => JSON.parse(localStorage.getItem('rb_artifacts') || '{}'));
    const [checklist, setChecklist] = useState(() => JSON.parse(localStorage.getItem('rb_checklist_tests') || '[]'));
    const [links, setLinks] = useState(() => JSON.parse(localStorage.getItem('rb_final_submission') || '{}'));

    useEffect(() => {
        const handleStorage = () => {
            setArtifacts(JSON.parse(localStorage.getItem('rb_artifacts') || '{}'));
            setChecklist(JSON.parse(localStorage.getItem('rb_checklist_tests') || '[]'));
            setLinks(JSON.parse(localStorage.getItem('rb_final_submission') || '{}'));
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const isValidUrl = (url) => {
        try { return new URL(url).protocol.startsWith('http'); } catch { return false; }
    };

    const stepsComplete = Object.values(artifacts).filter(v => v?.trim()).length === 8;
    const testsComplete = checklist.length === 10 && checklist.every(Boolean);
    const linksComplete = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deploy);

    const isShipped = stepsComplete && testsComplete && linksComplete;

    return (
        <nav className="kn-top-bar" style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: '#FFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--kn-space-lg)' }}>
                <NavLink to="/" className="kn-top-bar__project" style={{ textDecoration: 'none' }}>
                    AI Resume Builder
                </NavLink>
                <div style={{ display: 'flex', gap: 'var(--kn-space-md)' }}>
                    <NavLink to="/builder" className={({ isActive }) => isActive ? "kn-text-primary" : "kn-text-muted"} style={{ textDecoration: 'none', fontSize: 'var(--kn-size-small)', fontWeight: 500 }}>Builder</NavLink>
                    <NavLink to="/preview" className={({ isActive }) => isActive ? "kn-text-primary" : "kn-text-muted"} style={{ textDecoration: 'none', fontSize: 'var(--kn-size-small)', fontWeight: 500 }}>Preview</NavLink>
                    <NavLink to="/proof" className={({ isActive }) => isActive ? "kn-text-primary" : "kn-text-muted"} style={{ textDecoration: 'none', fontSize: 'var(--kn-size-small)', fontWeight: 500 }}>Proof</NavLink>
                </div>
            </div>
            <div className={`kn-top-bar__status ${isShipped ? 'kn-top-bar__status--shipped' : 'kn-top-bar__status--in-progress'}`} style={{
                fontSize: '10px',
                fontWeight: 700,
                padding: '4px 8px',
                borderRadius: '4px',
                color: isShipped ? 'var(--kn-success)' : 'var(--kn-accent)',
                borderColor: isShipped ? 'var(--kn-success)' : 'var(--kn-accent)',
                backgroundColor: isShipped ? 'rgba(74, 107, 82, 0.05)' : 'rgba(0, 105, 148, 0.05)'
            }}>
                {isShipped ? 'SHIPPED' : 'IN_PROGRESS'}
            </div>
        </nav>
    );
};

export default Navbar;
