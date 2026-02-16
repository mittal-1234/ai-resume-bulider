import React from 'react';
import { Copy, ExternalLink, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { STEPS } from '../constants';

const PremiumLayout = ({
    stepNumber,
    totalSteps = 8,
    projectName = "AI Resume Builder",
    title,
    subtext,
    children,
    lovableArtifact,
    setLovableArtifact,
    onNext,
    onBack,
    isNextDisabled
}) => {
    const handleCopy = () => {
        navigator.clipboard.writeText(lovableArtifact);
        // Simple visual feedback could be added here
    };

    return (
        <div className="kn-app">
            {/* Top Bar */}
            <header className="kn-top-bar">
                <div className="kn-top-bar__project">{projectName}</div>
                <div className="kn-top-bar__progress">
                    Project 3 — Step {stepNumber} of {totalSteps}
                </div>
                <div className="kn-top-bar__status kn-top-bar__status--in-progress">
                    IN_PROGRESS
                </div>
            </header>

            {/* Context Header */}
            <div className="kn-context-header">
                <h1>{title}</h1>
                <p className="kn-context-header__subtext">{subtext}</p>
            </div>

            {/* Main Content Area */}
            <main className="kn-main" style={{ gap: 0 }}>
                {/* Step Sidebar (new) */}
                <aside style={{ width: '240px', borderRight: '1px solid var(--kn-border-subtle)', padding: 'var(--kn-space-md)', overflowY: 'auto', backgroundColor: 'rgba(17, 17, 17, 0.02)' }}>
                    <h4 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--kn-text-secondary)', textTransform: 'uppercase', marginBottom: 'var(--kn-space-md)', letterSpacing: '0.05em' }}>Build Steps</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {STEPS.map((step) => {
                            const isCurrent = step.stepNumber === stepNumber;
                            const isCompleted = step.stepNumber < stepNumber; // Simplified completion check for sidebar
                            return (
                                <div
                                    key={step.id}
                                    style={{
                                        padding: '10px 12px',
                                        borderRadius: 'var(--kn-radius)',
                                        fontSize: '13px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        backgroundColor: isCurrent ? 'var(--kn-background)' : 'transparent',
                                        border: isCurrent ? '1px solid var(--kn-border-subtle)' : '1px solid transparent',
                                        color: isCurrent ? 'var(--kn-text-primary)' : 'var(--kn-text-secondary)',
                                        opacity: isCompleted || isCurrent ? 1 : 0.5
                                    }}
                                >
                                    <div style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        backgroundColor: isCurrent ? 'var(--kn-accent)' : (isCompleted ? 'var(--kn-success)' : 'transparent'),
                                        border: isCompleted || isCurrent ? 'none' : '1px solid var(--kn-border-subtle)'
                                    }} />
                                    <span style={{ fontWeight: isCurrent ? 600 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {step.stepNumber}. {step.title}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </aside>

                {/* Primary Workspace (70%) */}
                <div className="kn-workspace" style={{ flex: 1 }}>
                    {children}
                </div>

                {/* Secondary Build Panel (30%) */}
                <aside className="kn-panel">
                    <section className="kn-panel__section">
                        <h2 className="kn-panel__title">Copy This Into Lovable</h2>
                        <textarea
                            className="kn-textarea"
                            placeholder="Paste or edit artifact content here..."
                            value={lovableArtifact}
                            onChange={(e) => setLovableArtifact(e.target.value)}
                            style={{ minHeight: '300px' }}
                        />
                        <div className="kn-panel-actions">
                            <button className="kn-btn kn-btn--secondary" onClick={handleCopy}>
                                <Copy size={16} className="mr-2" style={{ marginRight: '8px' }} />
                                Copy
                            </button>
                            <a
                                href="https://lovable.dev"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="kn-btn kn-btn--primary"
                            >
                                <ExternalLink size={16} className="mr-2" style={{ marginRight: '8px' }} />
                                Build in Lovable
                            </a>
                        </div>
                    </section>

                    <section className="kn-panel__section">
                        <h2 className="kn-panel__title">Build Status</h2>
                        <div className="kn-btn-group">
                            <button className="kn-btn kn-btn--ghost">
                                <CheckCircle size={16} className="mr-2" style={{ marginRight: '8px', color: 'var(--kn-success)' }} />
                                It Worked
                            </button>
                            <button className="kn-btn kn-btn--ghost">
                                <AlertCircle size={16} className="mr-2" style={{ marginRight: '8px', color: 'var(--kn-accent)' }} />
                                Error
                            </button>
                            <button className="kn-btn kn-btn--ghost">
                                <ImageIcon size={16} className="mr-2" style={{ marginRight: '8px' }} />
                                Add Screenshot
                            </button>
                        </div>
                    </section>
                </aside>
            </main>

            {/* Proof Footer */}
            <footer className="kn-proof-footer">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="kn-btn-group">
                        <button
                            className="kn-btn kn-btn--secondary"
                            onClick={onBack}
                            disabled={stepNumber === 1}
                        >
                            Back
                        </button>
                        <button
                            className="kn-btn kn-btn--primary"
                            onClick={onNext}
                            disabled={isNextDisabled}
                        >
                            Next Step
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PremiumLayout;
