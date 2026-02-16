import React, { useState, useEffect } from 'react';
import ResumePreview from '../components/ResumePreview';

const ATSScoreCircle = ({ score }) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    let color = "#ef4444"; // Red
    let label = "Needs Work";
    if (score > 40) { color = "#f59e0b"; label = "Getting There"; } // Amber
    if (score > 70) { color = "#10b981"; label = "Strong Resume"; } // Green

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="50" cy="50" r={radius} stroke="#eee" strokeWidth="8" fill="transparent" />
                    <circle
                        cx="50" cy="50" r={radius} stroke={color} strokeWidth="8" fill="transparent"
                        strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                    />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '20px', color: '#111' }}>
                    {score}%
                </div>
            </div>
            <span style={{ fontSize: '12px', fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
        </div>
    );
};

const PreviewPage = () => {
    const [resumeData, setResumeData] = useState(null);
    const [selectedTemplate, setSelectedTemplate] = useState(() => {
        return localStorage.getItem('resumeTemplateChoice') || 'Classic';
    });

    const [selectedColor, setSelectedColor] = useState(() => {
        return localStorage.getItem('resumeColorChoice') || 'hsl(168, 60%, 40%)';
    });

    useEffect(() => {
        const saved = localStorage.getItem('resumeBuilderData');
        if (saved) {
            setResumeData(JSON.parse(saved));
        }

        // Listen for storage changes from BuilderPage
        const handleStorage = () => {
            const latest = localStorage.getItem('resumeBuilderData');
            if (latest) setResumeData(JSON.parse(latest));
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    useEffect(() => {
        localStorage.setItem('resumeTemplateChoice', selectedTemplate);
    }, [selectedTemplate]);

    useEffect(() => {
        localStorage.setItem('resumeColorChoice', selectedColor);
    }, [selectedColor]);

    const calculateAtsScore = (data) => {
        if (!data) return 0;
        let score = 0;
        const ACTION_VERBS = ['built', 'led', 'designed', 'implemented', 'created', 'optimized', 'automated', 'managed', 'developed'];

        if (data.personalInfo?.name?.trim()) score += 10;
        if (data.personalInfo?.email?.trim()) score += 10;
        if (data.summary?.trim().length > 50) score += 10;
        if (data.experience?.some(exp => exp.description?.trim().length > 0)) score += 15;
        if (data.education?.some(edu => edu.school?.trim() || edu.degree?.trim())) score += 10;

        const totalSkills = (data.skills?.technical?.length || 0) + (data.skills?.soft?.length || 0) + (data.skills?.tools?.length || 0);
        if (totalSkills >= 5) score += 10;
        if (data.projects?.some(proj => proj.title?.trim())) score += 10;
        if (data.personalInfo?.phone?.trim()) score += 5;
        if (data.links?.linkedin?.trim()) score += 5;
        if (data.links?.github?.trim()) score += 5;

        const hasVerbs = ACTION_VERBS.some(v => data.summary?.toLowerCase().includes(v));
        if (hasVerbs) score += 10;

        return Math.min(100, score);
    };

    const generateImprovements = (data) => {
        if (!data) return [];
        const improvements = [];
        const ACTION_VERBS = ['built', 'led', 'designed', 'implemented', 'created', 'optimized', 'automated', 'managed', 'developed'];
        const totalSkills = (data.skills?.technical?.length || 0) + (data.skills?.soft?.length || 0) + (data.skills?.tools?.length || 0);

        if (!data.personalInfo?.name?.trim()) improvements.push({ text: "Add your full name", points: 10 });
        if (!data.personalInfo?.email?.trim()) improvements.push({ text: "Add a professional email", points: 10 });
        if (!data.summary?.trim() || data.summary.trim().length <= 50) improvements.push({ text: "Write a longer summary (50+ chars)", points: 10 });
        if (!data.experience?.some(exp => exp.description?.trim().length > 0)) improvements.push({ text: "Add work experience with bullets", points: 15 });
        if (!data.education?.some(edu => edu.school?.trim() || edu.degree?.trim())) improvements.push({ text: "Add your education details", points: 10 });
        if (totalSkills < 5) improvements.push({ text: "Add at least 5 relevant skills", points: 10 });
        if (!data.projects?.some(proj => proj.title?.trim())) improvements.push({ text: "Add at least 1 project", points: 10 });
        if (!data.personalInfo?.phone?.trim()) improvements.push({ text: "Add your phone number", points: 5 });
        if (!data.links?.linkedin?.trim()) improvements.push({ text: "Link your LinkedIn profile", points: 5 });
        if (!data.links?.github?.trim()) improvements.push({ text: "Link your GitHub profile", points: 5 });

        const hasVerbs = ACTION_VERBS.some(v => data.summary?.toLowerCase().includes(v));
        if (!hasVerbs) improvements.push({ text: "Use action verbs in your summary", points: 10 });

        return improvements;
    };

    const handlePrint = () => window.print();
    const handleCopyText = () => {
        if (!resumeData) return;
        const d = resumeData;
        let text = `${d.personalInfo.name}\n${d.personalInfo.email} | ${d.personalInfo.phone} | ${d.personalInfo.location}\n`;
        if (d.links?.github || d.links?.linkedin) {
            text += `${d.links.github} ${d.links.linkedin}\n`;
        }
        text += `\nSUMMARY\n${d.summary}\n`;
        text += `\nEXPERIENCE\n`;
        d.experience.forEach(exp => {
            if (exp.role || exp.company) text += `${exp.role} | ${exp.company} | ${exp.dates}\n${exp.description}\n\n`;
        });
        text += `PROJECTS\n`;
        d.projects.forEach(proj => {
            if (proj.title) text += `${proj.title}\n${proj.description}\n\n`;
        });
        text += `EDUCATION\n`;
        d.education.forEach(edu => {
            if (edu.degree) text += `${edu.degree} | ${edu.school} | ${edu.year}\n`;
        });

        const skillsList = [...d.skills.technical, ...d.skills.soft, ...d.skills.tools].join(", ");
        text += `\nSKILLS\n${skillsList}\n`;

        navigator.clipboard.writeText(text);
        alert("Resume copied as plain text!");
    };

    if (!resumeData) return <div style={{ padding: '80px', textAlign: 'center' }}>Loading your resume...</div>;

    const score = calculateAtsScore(resumeData);
    const improvements = generateImprovements(resumeData);

    return (
        <main className="kn-main" style={{ backgroundColor: '#F8F9FA', padding: '40px 20px', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>

            {/* ATS Dashboard */}
            <div className="kn-card print-hide" style={{ width: '100%', maxWidth: '1000px', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
                <div style={{ flex: '0 0 200px', display: 'flex', justifyContent: 'center', borderRight: '1px solid #EEE', paddingRight: '32px' }}>
                    <ATSScoreCircle score={score} />
                </div>
                <div style={{ flex: 1 }}>
                    <h3 className="kn-h3" style={{ margin: '0 0 16px 0', fontSize: '18px' }}>ATS Optimization Suggestions</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
                        {improvements.length > 0 ? improvements.map((imp, i) => (
                            <div key={i} style={{ padding: '10px 16px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#475569' }}>{imp.text}</span>
                                <span style={{ fontWeight: 700, color: '#3B82F6', whiteSpace: 'nowrap' }}>+{imp.points} pts</span>
                            </div>
                        )) : (
                            <div style={{ gridColumn: '1/-1', color: '#10B981', fontWeight: 600 }}>✨ Perfect! Your resume is fully optimized.</div>
                        )}
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="kn-card print-hide" style={{ width: '100%', maxWidth: '1000px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {['Classic', 'Modern', 'Minimal'].map(t => (
                        <button
                            key={t}
                            className={`kn-btn ${selectedTemplate === t ? 'kn-btn--primary' : 'kn-btn--ghost'}`}
                            onClick={() => setSelectedTemplate(t)}
                            style={{ height: '36px', fontSize: '12px' }}
                        >
                            {t}
                        </button>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="kn-btn kn-btn--secondary" onClick={handleCopyText}>Copy as Text</button>
                    <button className="kn-btn kn-btn--primary" onClick={handlePrint} style={{ backgroundColor: selectedColor, borderColor: selectedColor }}>Print / Save PDF</button>
                </div>
            </div>

            {/* Resume Preview */}
            <div style={{ width: '100%', maxWidth: '850px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
                <ResumePreview data={resumeData} template={selectedTemplate} accentColor={selectedColor} />
            </div>

            <div className="print-hide" style={{ opacity: 0.5, fontSize: '12px' }}>
                Tip: For the best PDF, set Scale to "Initial" and Margins to "None" in the print dialog.
            </div>
        </main>
    );
};

export default PreviewPage;
