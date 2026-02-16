import React, { useState, useEffect } from 'react';
import ResumePreview from '../components/ResumePreview';

const SAMPLE_DATA = {
    personalInfo: { name: "Ankit Mittal", email: "ankit@talent.com", phone: "+91 98765 43210", location: "Bangalore, India" },
    summary: "Senior Software Engineer with 8+ years of experience in full-stack development. Specializing in React, Node.js, and Cloud Architecture. Passionate about building scalable applications and mentoring junior developers.",
    experience: [
        { role: "Senior Full Stack Developer", company: "Tech Giant Corp", dates: "2020 - Present", description: "• Led development of a high-traffic e-commerce platform using React and GraphQL.\n• Optimized database queries, reducing latency by 40%.\n• Managed a team of 5 developers and improved code review quality." },
        { role: "Software Engineer", company: "Innovate AI", dates: "2017 - 2020", description: "• Developed core features for an AI-driven analytics dashboard.\n• Implemented real-time data visualization using D3.js.\n• Collaborated with data scientists to integrate ML models into production." }
    ],
    projects: [
        { title: "AI Portfolio Builder", techStack: ["React", "OpenAI", "Tailwind"], description: "An automated tool that generates professional portfolios from GitHub repositories.", githubUrl: "https://github.com/ankit/portfolio", liveUrl: "https://portfolio.ai" },
        { title: "Cloud Scale API", techStack: ["Node.js", "AWS Lambda", "DynamoDB"], description: "Serverless API handling 10M+ requests monthly with high availability.", githubUrl: "https://github.com/ankit/api", liveUrl: "" }
    ],
    education: [
        { degree: "B.Tech in Computer Science", school: "National Institute of Technology", year: "2016" }
    ],
    skills: {
        technical: ["React", "JavaScript", "TypeScript", "Node.js", "Python"],
        soft: ["Team Leadership", "Problem Solving"],
        tools: ["AWS", "Docker", "Git", "GraphQL"]
    },
    links: { github: "https://github.com/ankit", linkedin: "https://linkedin.com/in/ankit" }
};

const TagInput = ({ tags, onAdd, onRemove, placeholder }) => {
    const [input, setInput] = React.useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && input.trim()) {
            e.preventDefault();
            onAdd(input.trim());
            setInput('');
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {tags.map((tag, i) => (
                    <span key={i} className="kn-pill">
                        {tag}
                        <button className="kn-pill__remove" onClick={() => onRemove(tag)}>×</button>
                    </span>
                ))}
            </div>
            <input
                type="text"
                className="kn-input"
                placeholder={placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
            />
        </div>
    );
};

const BuilderPage = () => {
    const [resumeData, setResumeData] = useState(() => {
        const saved = localStorage.getItem('resumeBuilderData');
        if (saved) {
            const data = JSON.parse(saved);
            // Migration check: if skills is still a string
            if (typeof data.skills === 'string') {
                data.skills = { technical: [], soft: [], tools: [] };
            }
            // Migration for projects
            if (data.projects) {
                data.projects = data.projects.map(p => ({
                    ...p,
                    techStack: p.techStack || (p.tech ? p.tech.split(',').map(s => s.trim()) : []),
                    githubUrl: p.githubUrl || '',
                    liveUrl: p.liveUrl || ''
                }));
            }
            return data;
        }
        return {
            personalInfo: { name: '', email: '', phone: '', location: '' },
            summary: '',
            education: [{ school: '', degree: '', year: '' }],
            experience: [{ company: '', role: '', dates: '', description: '' }],
            projects: [{ title: '', techStack: [], description: '', githubUrl: '', liveUrl: '' }],
            skills: { technical: [], soft: [], tools: [] },
            links: { github: '', linkedin: '' }
        };
    });

    const [selectedTemplate, setSelectedTemplate] = useState(() => {
        return localStorage.getItem('resumeTemplateChoice') || 'Classic';
    });

    const [selectedColor, setSelectedColor] = useState(() => {
        return localStorage.getItem('resumeColorChoice') || 'hsl(168, 60%, 40%)';
    });

    const [showToast, setShowToast] = useState(false);
    const [expandedProject, setExpandedProject] = useState(0);
    const [isSuggesting, setIsSuggesting] = useState(false);

    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
    }, [resumeData]);

    useEffect(() => {
        localStorage.setItem('resumeTemplateChoice', selectedTemplate);
    }, [selectedTemplate]);

    useEffect(() => {
        localStorage.setItem('resumeColorChoice', selectedColor);
    }, [selectedColor]);

    const handleDownload = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    // Bullet Guidance Logic
    const ACTION_VERBS = ['Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created', 'Optimized', 'Automated'];

    const getBulletGuidance = (text) => {
        if (!text || text.trim() === "") return null;
        const issues = [];
        const firstWord = text.trim().split(/\s+/)[0].replace(/[^a-zA-Z]/g, '');

        if (!ACTION_VERBS.some(v => v.toLowerCase() === firstWord.toLowerCase())) {
            issues.push("Start with a strong action verb.");
        }

        if (!/[0-9]+|%|[KkMm]\+/.test(text)) {
            issues.push("Add measurable impact (numbers).");
        }

        return issues;
    };

    // ATS Scoring Logic (Deterministic)
    const calculateAtsScore = (data) => {
        let score = 0;
        const ACTION_VERBS = ['built', 'led', 'designed', 'implemented', 'created', 'optimized', 'automated', 'managed', 'developed'];

        // 1. Name (+10)
        if (data.personalInfo.name?.trim()) score += 10;
        // 2. Email (+10)
        if (data.personalInfo.email?.trim()) score += 10;
        // 3. Summary > 50 chars (+10)
        if (data.summary?.trim().length > 50) score += 10;
        // 4. Experience with bullets (+15)
        const hasExpBullets = data.experience.some(exp => exp.description?.trim().length > 0);
        if (hasExpBullets) score += 15;
        // 5. Education (+10)
        const hasEdu = data.education.some(edu => edu.school?.trim() || edu.degree?.trim());
        if (hasEdu) score += 10;
        // 6. Skills >= 5 (+10)
        const totalSkills = (data.skills.technical?.length || 0) + (data.skills.soft?.length || 0) + (data.skills.tools?.length || 0);
        if (totalSkills >= 5) score += 10;
        // 7. Project >= 1 (+10)
        const hasProject = data.projects.some(proj => proj.title?.trim());
        if (hasProject) score += 10;
        // 8. Phone (+5)
        if (data.personalInfo.phone?.trim()) score += 5;
        // 9. LinkedIn (+5)
        if (data.links.linkedin?.trim()) score += 5;
        // 10. GitHub (+5)
        if (data.links.github?.trim()) score += 5;
        // 11. Action Verbs in Summary (+10)
        const hasVerbs = ACTION_VERBS.some(v => data.summary?.toLowerCase().includes(v));
        if (hasVerbs) score += 10;

        return Math.min(100, score);
    };

    const generateImprovements = (data) => {
        const improvements = [];
        const ACTION_VERBS = ['built', 'led', 'designed', 'implemented', 'created', 'optimized', 'automated', 'managed', 'developed'];
        const totalSkills = (data.skills.technical?.length || 0) + (data.skills.soft?.length || 0) + (data.skills.tools?.length || 0);

        if (!data.personalInfo.name?.trim()) improvements.push("Add your full name (+10 points)");
        if (!data.personalInfo.email?.trim()) improvements.push("Add a professional email (+10 points)");
        if (!data.summary?.trim() || data.summary.trim().length <= 50) improvements.push("Write a longer summary (50+ chars) (+10 points)");
        if (!data.experience.some(exp => exp.description?.trim().length > 0)) improvements.push("Add work experience with bullets (+15 points)");
        if (!data.education.some(edu => edu.school?.trim() || edu.degree?.trim())) improvements.push("Add your education details (+10 points)");
        if (totalSkills < 5) improvements.push("Add at least 5 relevant skills (+10 points)");
        if (!data.projects.some(proj => proj.title?.trim())) improvements.push("Add at least 1 project (+10 points)");
        if (!data.personalInfo.phone?.trim()) improvements.push("Add your phone number (+5 points)");
        if (!data.links.linkedin?.trim()) improvements.push("Link your LinkedIn profile (+5 points)");
        if (!data.links.github?.trim()) improvements.push("Link your GitHub profile (+5 points)");

        const hasVerbs = ACTION_VERBS.some(v => data.summary?.toLowerCase().includes(v));
        if (!hasVerbs) improvements.push("Use action verbs in your summary (+10 points)");

        return improvements.slice(0, 3);
    };

    const handleSuggestSkills = () => {
        setIsSuggesting(true);
        setTimeout(() => {
            setResumeData(prev => ({
                ...prev,
                skills: {
                    technical: Array.from(new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])),
                    soft: Array.from(new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])),
                    tools: Array.from(new Set([...prev.skills.tools, "Git", "Docker", "AWS"]))
                }
            }));
            setIsSuggesting(false);
        }, 1000);
    };

    const score = calculateAtsScore(resumeData);
    const improvements = generateImprovements(resumeData);

    const handleLoadSample = () => {
        setResumeData(SAMPLE_DATA);
    };

    const updateNested = (section, field, value) => {
        setResumeData(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const updateArray = (section, index, field, value) => {
        const newArray = [...resumeData[section]];
        newArray[index] = { ...newArray[index], [field]: value };
        setResumeData(prev => ({ ...prev, [section]: newArray }));
    };

    const addItem = (section, template) => {
        setResumeData(prev => ({
            ...prev,
            [section]: [...prev[section], { ...template }]
        }));
        if (section === 'projects') setExpandedProject(resumeData.projects.length);
    };

    const removeItem = (section, index) => {
        if (resumeData[section].length <= 1) return;
        setResumeData(prev => ({
            ...prev,
            [section]: prev[section].filter((_, i) => i !== index)
        }));
    };

    const addSkill = (category, skill) => {
        if (!resumeData.skills[category].includes(skill)) {
            setResumeData(prev => ({
                ...prev,
                skills: {
                    ...prev.skills,
                    [category]: [...prev.skills[category], skill]
                }
            }));
        }
    };

    const removeSkill = (category, skill) => {
        setResumeData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: prev.skills[category].filter(s => s !== skill)
            }
        }));
    };

    const addProjectTech = (idx, tech) => {
        const newProjects = [...resumeData.projects];
        if (!newProjects[idx].techStack.includes(tech)) {
            newProjects[idx].techStack = [...newProjects[idx].techStack, tech];
            setResumeData(prev => ({ ...prev, projects: newProjects }));
        }
    };

    const removeProjectTech = (idx, tech) => {
        const newProjects = [...resumeData.projects];
        newProjects[idx].techStack = newProjects[idx].techStack.filter(t => t !== tech);
        setResumeData(prev => ({ ...prev, projects: newProjects }));
    };

    return (
        <main className="kn-main" style={{ gap: 0, padding: 0 }}>
            {/* Left: Form (50%) */}
            <div style={{ flex: '0 0 50%', height: 'calc(100vh - 56px)', overflow: 'auto', padding: 'var(--kn-space-lg)', borderRight: '1px solid var(--kn-border-color)' }}>

                {/* Score Section */}
                <div className="kn-card" style={{ marginBottom: 'var(--kn-space-lg)', backgroundColor: '#111', color: '#fff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-sm)' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.8 }}>ATS Readiness Score</span>
                        <span style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--kn-font-heading)', color: score > 70 ? 'var(--kn-success)' : 'inherit' }}>{score}/100</span>
                    </div>
                    <div style={{ height: '4px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden', marginBottom: 'var(--kn-space-md)' }}>
                        <div style={{ height: '100%', width: `${score}%`, backgroundColor: score > 70 ? 'var(--kn-success)' : 'var(--kn-accent)', transition: 'width 0.4s ease' }} />
                    </div>
                    {improvements.length > 0 && (
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'var(--kn-space-sm)' }}>
                            <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px', opacity: 0.5 }}>Top 3 Improvements</p>
                            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                                {improvements.map((s, i) => (
                                    <li key={i} style={{ fontSize: '12px', marginBottom: '4px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <span style={{ color: 'var(--kn-accent)' }}>•</span> {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Template Switcher */}
                <div className="kn-card" style={{ marginBottom: 'var(--kn-space-lg)', padding: 'var(--kn-space-sm)' }}>
                    <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--kn-text-secondary)', marginBottom: '8px', letterSpacing: '0.05em' }}>Layout Template</p>
                    <div className="kn-btn-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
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
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-lg)' }}>
                    <h2 className="kn-h2" style={{ margin: 0 }}>Resume Content</h2>
                    <button className="kn-btn kn-btn--secondary" onClick={handleLoadSample}>Load Sample Data</button>
                </div>

                {/* Personal Info */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-md)' }}>
                    <h3 className="kn-panel__title">Personal Information</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--kn-space-sm)' }}>
                        <div className="kn-field">
                            <label className="kn-label">Full Name</label>
                            <input type="text" className="kn-input" value={resumeData.personalInfo.name} onChange={(e) => updateNested('personalInfo', 'name', e.target.value)} />
                        </div>
                        <div className="kn-field">
                            <label className="kn-label">Email</label>
                            <input type="email" className="kn-input" value={resumeData.personalInfo.email} onChange={(e) => updateNested('personalInfo', 'email', e.target.value)} />
                        </div>
                        <div className="kn-field">
                            <label className="kn-label">Phone</label>
                            <input type="text" className="kn-input" value={resumeData.personalInfo.phone} onChange={(e) => updateNested('personalInfo', 'phone', e.target.value)} />
                        </div>
                        <div className="kn-field">
                            <label className="kn-label">Location</label>
                            <input type="text" className="kn-input" value={resumeData.personalInfo.location} onChange={(e) => updateNested('personalInfo', 'location', e.target.value)} />
                        </div>
                    </div>
                </section>

                {/* Summary */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-md)' }}>
                    <h3 className="kn-panel__title">Professional Summary</h3>
                    <textarea
                        className="kn-textarea"
                        style={{ minHeight: '100px' }}
                        value={resumeData.summary}
                        onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                    />
                </section>

                {/* Experience */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-sm)' }}>
                        <h3 className="kn-panel__title" style={{ margin: 0 }}>Experience</h3>
                        <button className="kn-btn kn-btn--ghost" onClick={() => addItem('experience', { company: '', role: '', dates: '', description: '' })}>+ Add</button>
                    </div>
                    {resumeData.experience.map((exp, idx) => {
                        const guidance = getBulletGuidance(exp.description);
                        return (
                            <div key={idx} style={{ padding: 'var(--kn-space-sm)', border: '1px solid var(--kn-border-subtle)', borderRadius: 'var(--kn-radius)', marginBottom: 'var(--kn-space-sm)', position: 'relative' }}>
                                {idx > 0 && <button onClick={() => removeItem('experience', idx)} style={{ position: 'absolute', right: '10px', top: '10px', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--kn-accent)' }}>×</button>}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--kn-space-sm)' }}>
                                    <div className="kn-field">
                                        <label className="kn-label">Company</label>
                                        <input type="text" className="kn-input" value={exp.company} onChange={(e) => updateArray('experience', idx, 'company', e.target.value)} />
                                    </div>
                                    <div className="kn-field">
                                        <label className="kn-label">Role</label>
                                        <input type="text" className="kn-input" value={exp.role} onChange={(e) => updateArray('experience', idx, 'role', e.target.value)} />
                                    </div>
                                </div>
                                <div className="kn-field">
                                    <label className="kn-label">Dates (e.g. 2020 - Present)</label>
                                    <input type="text" className="kn-input" value={exp.dates} onChange={(e) => updateArray('experience', idx, 'dates', e.target.value)} />
                                </div>
                                <div className="kn-field">
                                    <label className="kn-label">Description</label>
                                    <textarea className="kn-textarea" style={{ minHeight: '80px' }} value={exp.description} onChange={(e) => updateArray('experience', idx, 'description', e.target.value)} />
                                    {guidance && (
                                        <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            {guidance.map((g, i) => (
                                                <span key={i} style={{ fontSize: '10px', backgroundColor: 'rgba(139, 0, 0, 0.05)', color: 'var(--kn-accent)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                                                    {g === "Start with a strong action verb." ? "Verb Missing" : "Needs Metrics"} • {g}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* Projects */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-sm)' }}>
                        <h3 className="kn-panel__title" style={{ margin: 0 }}>Projects</h3>
                        <button className="kn-btn kn-btn--ghost" onClick={() => addItem('projects', { title: '', techStack: [], description: '', githubUrl: '', liveUrl: '' })}>+ Add Project</button>
                    </div>
                    {resumeData.projects.map((proj, idx) => {
                        const isExpanded = expandedProject === idx;
                        const guidance = getBulletGuidance(proj.description);
                        const charCount = proj.description.length;

                        return (
                            <div key={idx} className="kn-accordion">
                                <div className="kn-accordion__header" onClick={() => setExpandedProject(isExpanded ? null : idx)}>
                                    <h4 className="kn-accordion__title">{proj.title || `Project ${idx + 1}`}</h4>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        {idx > 0 && <button onClick={(e) => { e.stopPropagation(); removeItem('projects', idx); }} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--kn-accent)', fontSize: '18px' }}>×</button>}
                                        <span style={{ fontSize: '10px', transition: 'transform 0.2s', transform: isExpanded ? 'rotate(180deg)' : 'none' }}>▼</span>
                                    </div>
                                </div>

                                {isExpanded && (
                                    <div className="kn-accordion__content">
                                        <div className="kn-field">
                                            <label className="kn-label">Project Title</label>
                                            <input type="text" className="kn-input" value={proj.title} onChange={(e) => updateArray('projects', idx, 'title', e.target.value)} />
                                        </div>

                                        <div className="kn-field">
                                            <label className="kn-label">Technologies (Press Enter to add)</label>
                                            <TagInput
                                                tags={proj.techStack}
                                                onAdd={(t) => addProjectTech(idx, t)}
                                                onRemove={(t) => removeProjectTech(idx, t)}
                                                placeholder="e.g. React, Docker..."
                                            />
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--kn-space-sm)' }}>
                                            <div className="kn-field">
                                                <label className="kn-label">GitHub URL</label>
                                                <input type="text" className="kn-input" value={proj.githubUrl} onChange={(e) => updateArray('projects', idx, 'githubUrl', e.target.value)} />
                                            </div>
                                            <div className="kn-field">
                                                <label className="kn-label">Live URL</label>
                                                <input type="text" className="kn-input" value={proj.liveUrl} onChange={(e) => updateArray('projects', idx, 'liveUrl', e.target.value)} />
                                            </div>
                                        </div>

                                        <div className="kn-field">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-xs)' }}>
                                                <label className="kn-label" style={{ margin: 0 }}>Description</label>
                                                <span style={{ fontSize: '10px', color: charCount > 200 ? 'var(--kn-accent)' : 'var(--kn-text-secondary)' }}>{charCount}/200</span>
                                            </div>
                                            <textarea
                                                className="kn-textarea"
                                                style={{ minHeight: '80px' }}
                                                value={proj.description}
                                                maxLength={200}
                                                onChange={(e) => updateArray('projects', idx, 'description', e.target.value)}
                                            />
                                            {guidance && (
                                                <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                    {guidance.map((g, i) => (
                                                        <span key={i} style={{ fontSize: '10px', backgroundColor: 'rgba(139, 0, 0, 0.05)', color: 'var(--kn-accent)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                                                            {g === "Start with a strong action verb." ? "Verb Missing" : "Needs Metrics"} • {g}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </section>

                {/* Education */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-sm)' }}>
                        <h3 className="kn-panel__title" style={{ margin: 0 }}>Education</h3>
                        <button className="kn-btn kn-btn--ghost" onClick={() => addItem('education', { school: '', degree: '', year: '' })}>+ Add</button>
                    </div>
                    {resumeData.education.map((edu, idx) => (
                        <div key={idx} style={{ padding: 'var(--kn-space-sm)', border: '1px solid var(--kn-border-subtle)', borderRadius: 'var(--kn-radius)', marginBottom: 'var(--kn-space-sm)', position: 'relative' }}>
                            {idx > 0 && <button onClick={() => removeItem('education', idx)} style={{ position: 'absolute', right: '10px', top: '10px', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--kn-accent)' }}>×</button>}
                            <div className="kn-field">
                                <label className="kn-label">School / University</label>
                                <input type="text" className="kn-input" value={edu.school} onChange={(e) => updateArray('education', idx, 'school', e.target.value)} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--kn-space-sm)' }}>
                                <div className="kn-field">
                                    <label className="kn-label">Degree</label>
                                    <input type="text" className="kn-input" value={edu.degree} onChange={(e) => updateArray('education', idx, 'degree', e.target.value)} />
                                </div>
                                <div className="kn-field">
                                    <label className="kn-label">Graduation Year</label>
                                    <input type="text" className="kn-input" value={edu.year} onChange={(e) => updateArray('education', idx, 'year', e.target.value)} />
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Skills */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-sm)' }}>
                        <h3 className="kn-panel__title" style={{ margin: 0 }}>Skills</h3>
                        <button
                            className="kn-btn kn-btn--ghost"
                            style={{ fontSize: '11px', color: 'var(--kn-accent)' }}
                            onClick={handleSuggestSkills}
                            disabled={isSuggesting}
                        >
                            {isSuggesting ? 'Thinking...' : '✨ Suggest Skills'}
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--kn-space-md)' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-xs)' }}>
                                <label className="kn-label" style={{ margin: 0 }}>Technical Skills</label>
                                <span className="kn-badge">{resumeData.skills.technical.length}</span>
                            </div>
                            <TagInput
                                tags={resumeData.skills.technical}
                                onAdd={(s) => addSkill('technical', s)}
                                onRemove={(s) => removeSkill('technical', s)}
                                placeholder="e.g. React, Node.js..."
                            />
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-xs)' }}>
                                <label className="kn-label" style={{ margin: 0 }}>Soft Skills</label>
                                <span className="kn-badge">{resumeData.skills.soft.length}</span>
                            </div>
                            <TagInput
                                tags={resumeData.skills.soft}
                                onAdd={(s) => addSkill('soft', s)}
                                onRemove={(s) => removeSkill('soft', s)}
                                placeholder="e.g. Team Leadership..."
                            />
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--kn-space-xs)' }}>
                                <label className="kn-label" style={{ margin: 0 }}>Tools & Technologies</label>
                                <span className="kn-badge">{resumeData.skills.tools.length}</span>
                            </div>
                            <TagInput
                                tags={resumeData.skills.tools}
                                onAdd={(s) => addSkill('tools', s)}
                                onRemove={(s) => removeSkill('tools', s)}
                                placeholder="e.g. Git, Docker, AWS..."
                            />
                        </div>
                    </div>
                </section>

                {/* Links */}
                <section className="kn-card" style={{ marginBottom: 'var(--kn-space-lg)' }}>
                    <h3 className="kn-panel__title">Links</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--kn-space-sm)' }}>
                        <div className="kn-field">
                            <label className="kn-label">GitHub URL</label>
                            <input type="text" className="kn-input" value={resumeData.links.github} onChange={(e) => updateNested('links', 'github', e.target.value)} />
                        </div>
                        <div className="kn-field">
                            <label className="kn-label">LinkedIn URL</label>
                            <input type="text" className="kn-input" value={resumeData.links.linkedin} onChange={(e) => updateNested('links', 'linkedin', e.target.value)} />
                        </div>
                    </div>
                </section>
            </div>

            {/* Right: Preview (50%) */}
            <div style={{ flex: '0 0 50%', height: 'calc(100vh - 56px)', overflow: 'auto', padding: 'var(--kn-space-xl)', backgroundColor: '#F0F0F0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                {/* Customization Toolbar */}
                <div className="kn-card" style={{ width: '100%', maxWidth: '800px', marginBottom: 'var(--kn-space-lg)', padding: 'var(--kn-space-md)', animation: 'slideDown 0.3s ease' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--kn-space-xl)' }}>

                        {/* Templates */}
                        <div style={{ flex: 1 }}>
                            <label className="kn-label" style={{ marginBottom: '12px' }}>Choose Template</label>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                {[
                                    { name: 'Classic', desc: 'Serif • Rules' },
                                    { name: 'Modern', desc: '2-Column • Sidebar' },
                                    { name: 'Minimal', desc: 'Sans • Clean' }
                                ].map(t => (
                                    <div
                                        key={t.name}
                                        onClick={() => setSelectedTemplate(t.name)}
                                        style={{
                                            width: '100px',
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s',
                                            transform: selectedTemplate === t.name ? 'scale(1.05)' : 'none'
                                        }}
                                    >
                                        <div style={{
                                            width: '100%',
                                            aspectRatio: '1/1.4',
                                            backgroundColor: '#FFF',
                                            border: selectedTemplate === t.name ? '2px solid #3B82F6' : '1px solid #DDD',
                                            borderRadius: '4px',
                                            padding: '8px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '4px',
                                            position: 'relative',
                                            boxShadow: selectedTemplate === t.name ? '0 4px 12px rgba(59, 130, 246, 0.2)' : 'none'
                                        }}>
                                            {selectedTemplate === t.name && (
                                                <div style={{ position: 'absolute', top: '-6px', right: '-6px', backgroundColor: '#3B82F6', color: '#FFF', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 900 }}>✓</div>
                                            )}
                                            {/* Thumbnail Sketch */}
                                            <div style={{ height: '4px', width: t.name === 'Classic' ? '60%' : '100%', backgroundColor: '#EEE', alignSelf: t.name === 'Classic' ? 'center' : 'flex-start' }} />
                                            <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
                                                {t.name === 'Modern' && <div style={{ width: '30%', backgroundColor: '#F8F8F8', borderRadius: '2px' }} />}
                                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                                    <div style={{ height: '3px', width: '100%', backgroundColor: '#F5F5F5' }} />
                                                    <div style={{ height: '3px', width: '80%', backgroundColor: '#F5F5F5' }} />
                                                    <div style={{ height: '3px', width: '90%', backgroundColor: '#F5F5F5' }} />
                                                </div>
                                            </div>
                                        </div>
                                        <p style={{ margin: '6px 0 0 0', fontSize: '10px', fontWeight: 700, textAlign: 'center' }}>{t.name}</p>
                                        <p style={{ margin: 0, fontSize: '9px', color: '#999', textAlign: 'center' }}>{t.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Colors */}
                        <div style={{ flex: 1 }}>
                            <label className="kn-label" style={{ marginBottom: '12px' }}>Accent Color</label>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                {[
                                    { name: 'Teal', val: 'hsl(168, 60%, 40%)' },
                                    { name: 'Navy', val: 'hsl(220, 60%, 35%)' },
                                    { name: 'Burgundy', val: 'hsl(345, 60%, 35%)' },
                                    { name: 'Forest', val: 'hsl(150, 50%, 30%)' },
                                    { name: 'Charcoal', val: 'hsl(0, 0%, 25%)' }
                                ].map(c => (
                                    <div
                                        key={c.name}
                                        onClick={() => setSelectedColor(c.val)}
                                        style={{
                                            width: '28px',
                                            height: '28px',
                                            borderRadius: '50%',
                                            backgroundColor: c.val,
                                            cursor: 'pointer',
                                            border: selectedColor === c.val ? '2px solid #FFF' : '2px solid transparent',
                                            boxShadow: selectedColor === c.val ? '0 0 0 2px #3B82F6' : '0 2px 4px rgba(0,0,0,0.1)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'transform 0.2s'
                                        }}
                                        title={c.name}
                                    >
                                        {selectedColor === c.val && <span style={{ color: '#FFF', fontSize: '12px' }}>✓</span>}
                                    </div>
                                ))}
                            </div>

                            <button
                                className="kn-btn kn-btn--primary"
                                style={{ marginTop: '24px', width: '100%', backgroundColor: selectedColor, borderColor: selectedColor }}
                                onClick={handleDownload}
                            >
                                Download PDF
                            </button>
                        </div>

                    </div>

                    {showToast && (
                        <div style={{
                            marginTop: '12px',
                            padding: '8px 16px',
                            backgroundColor: '#111',
                            color: '#FFF',
                            borderRadius: 'var(--kn-radius)',
                            fontSize: '12px',
                            textAlign: 'center',
                            animation: 'fadeInUp 0.3s ease'
                        }}>
                            ✨ PDF export ready! Check your downloads.
                        </div>
                    )}
                </div>

                <div style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'center' }}>
                    <ResumePreview data={resumeData} template={selectedTemplate} accentColor={selectedColor} />
                </div>
            </div>
        </main>
    );
};

export default BuilderPage;
