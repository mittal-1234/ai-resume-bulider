import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { STEPS } from '../constants';
import PremiumLayout from './PremiumLayout';

const BuildTrack = () => {
    const { stepId } = useParams();
    const navigate = useNavigate();

    // Find current step index
    const currentStepIndex = STEPS.findIndex(s => s.id === stepId);
    const currentStep = STEPS[currentStepIndex];

    // State for artifacts with safe parsing
    const [artifacts, setArtifacts] = useState(() => {
        try {
            const saved = localStorage.getItem('rb_artifacts');
            return saved ? JSON.parse(saved) : {};
        } catch (e) {
            console.error("Failed to parse rb_artifacts", e);
            return {};
        }
    });

    const setStepArtifact = (value) => {
        if (!currentStep) return;
        const newArtifacts = { ...artifacts, [currentStep.id]: value };
        setArtifacts(newArtifacts);
        localStorage.setItem('rb_artifacts', JSON.stringify(newArtifacts));
        localStorage.setItem(`rb_step_${currentStep.stepNumber}_artifact`, value);
    };

    const isStepCompleted = (index) => {
        const step = STEPS[index];
        if (!step) return false;
        const val = artifacts[step.id];
        return val && typeof val === 'string' && val.trim().length > 0;
    };

    // Check gating: find the first incomplete step
    const firstIncompleteStepIndex = STEPS.findIndex((_, idx) => !isStepCompleted(idx));

    useEffect(() => {
        if (firstIncompleteStepIndex !== -1 && currentStepIndex > firstIncompleteStepIndex) {
            // Redirect to the first incomplete step
            navigate(`/rb/${STEPS[firstIncompleteStepIndex].id}`, { replace: true });
        }
    }, [currentStepIndex, firstIncompleteStepIndex, navigate]);

    // If step doesn't exist, redirect to the first available step
    if (!currentStep) {
        return <Navigate to={`/rb/${STEPS[0].id}`} replace />;
    }

    const currentArtifact = artifacts[currentStep.id] || "";
    const isNextDisabled = !currentArtifact.trim();

    const handleNext = () => {
        if (currentStepIndex < STEPS.length - 1) {
            navigate(`/rb/${STEPS[currentStepIndex + 1].id}`);
        } else {
            navigate('/rb/proof');
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            navigate(`/rb/${STEPS[currentStepIndex - 1].id}`);
        }
    };

    return (
        <PremiumLayout
            stepNumber={currentStep.stepNumber}
            title={currentStep.title}
            subtext={currentStep.subtext}
            lovableArtifact={currentArtifact}
            setLovableArtifact={setStepArtifact}
            onNext={handleNext}
            onBack={handleBack}
            isNextDisabled={isNextDisabled}
        >
            <div className="kn-card" style={{ padding: 'var(--kn-space-lg)' }}>
                <h3 className="kn-h3" style={{ marginBottom: 'var(--kn-space-md)' }}>Instructions</h3>
                <p className="kn-text-block">
                    This is the workspace for <strong>Step {currentStep.stepNumber}</strong>.
                    Understand the requirements and provide the necessary artifact in the build panel to continue.
                </p>
                <div className="kn-prompt-box" style={{ marginTop: 'var(--kn-space-lg)' }}>
                    <p style={{ margin: 0, fontWeight: 600 }}>Suggested Starting Prompt:</p>
                    <p style={{ margin: 'var(--kn-space-xs) 0', opacity: 0.8 }}>
                        {currentStep.defaultArtifact}
                    </p>
                </div>
                <div style={{ marginTop: 'var(--kn-space-xl)', padding: 'var(--kn-space-md)', border: '1px solid var(--kn-border-subtle)', borderRadius: 'var(--kn-radius)', backgroundColor: 'rgba(74, 107, 82, 0.05)' }}>
                    <p className="kn-text-small" style={{ color: 'var(--kn-success)', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                        Artifact Status: {isStepCompleted(currentStepIndex) ? "Provided" : "Pending"}
                    </p>
                </div>
            </div>
        </PremiumLayout>
    );
};

export default BuildTrack;
