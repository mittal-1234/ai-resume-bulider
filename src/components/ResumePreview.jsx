import { ExternalLink, Github } from 'lucide-react';

const ResumePreview = ({ data, template = 'Classic', accentColor = 'hsl(168, 60%, 40%)' }) => {
    if (!data) return null;

    const { personalInfo, summary, education, experience, projects, skills, links } = data;

    // Helper to check if an array section has actual content
    const hasContent = (arr) => arr?.some(item => Object.values(item).some(val =>
        Array.isArray(val) ? val.length > 0 : (val && val.toString().trim() !== "")
    ));
    const hasSimpleContent = (val) => val && val.toString().trim().length > 0;
    const hasSkills = () => skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0;

    const renderHeader = () => {
        if (template === 'Modern') {
            return (
                <header style={{ backgroundColor: accentColor, color: '#FFFFFF', padding: '32px', margin: '-40px -60px 32px -60px', textAlign: 'left' }}>
                    <h1 className="kn-h1" style={{ margin: 0, color: '#FFFFFF', fontSize: '2.5rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {personalInfo?.name || "Your Name"}
                    </h1>
                    <div style={{ marginTop: '16px', display: 'flex', gap: '24px', fontSize: '12px', opacity: 0.9 }}>
                        {hasSimpleContent(personalInfo?.email) && <span>{personalInfo.email}</span>}
                        {hasSimpleContent(personalInfo?.phone) && <span>{personalInfo.phone}</span>}
                        {hasSimpleContent(personalInfo?.location) && <span>{personalInfo.location}</span>}
                    </div>
                </header>
            );
        }

        if (template === 'Minimal') {
            return (
                <header style={{ marginBottom: '40px', textAlign: 'left' }}>
                    <h1 className="kn-h1" style={{ margin: '0 0 8px 0', fontSize: '2.5rem', fontWeight: 300, color: '#111' }}>
                        {personalInfo?.name || "Your Name"}
                    </h1>
                    <div style={{ fontSize: '13px', color: '#666', borderTop: '1px solid #EEE', paddingTop: '12px', display: 'flex', gap: '20px' }}>
                        {hasSimpleContent(personalInfo?.email) && <span>{personalInfo.email}</span>}
                        {hasSimpleContent(personalInfo?.phone) && <span>{personalInfo.phone}</span>}
                        {hasSimpleContent(personalInfo?.location) && <span>{personalInfo.location}</span>}
                    </div>
                </header>
            );
        }

        // Default: Classic
        return (
            <header style={{ borderBottom: `2px solid ${accentColor}`, paddingBottom: '20px', marginBottom: '24px', textAlign: 'center' }}>
                <h1 className="kn-h1" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '0.15em', color: accentColor }}>
                    {personalInfo?.name || "Your Name"}
                </h1>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '12px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {hasSimpleContent(personalInfo?.email) && <span>{personalInfo.email}</span>}
                    {hasSimpleContent(personalInfo?.phone) && <span>{personalInfo.phone}</span>}
                    {hasSimpleContent(personalInfo?.location) && <span>{personalInfo.location}</span>}
                </div>
            </header>
        );
    };

    const sectionTitleStyle = template === 'Modern'
        ? { fontSize: '12px', fontWeight: 800, color: accentColor, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: `1px solid ${accentColor}`, paddingBottom: '4px' }
        : template === 'Minimal'
            ? { fontSize: '11px', fontWeight: 400, color: '#999', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.25em' }
            : { fontSize: '14px', fontWeight: 700, borderLeft: `4px solid ${accentColor}`, paddingLeft: '12px', marginBottom: '16px', textTransform: 'uppercase', color: '#111' };

    const Pill = ({ text }) => (
        <span style={{
            fontSize: '10px',
            padding: '2px 8px',
            backgroundColor: template === 'Modern' ? `${accentColor}15` : '#F3F4F6',
            border: `1px solid ${template === 'Modern' ? `${accentColor}30` : '#E5E7EB'}`,
            borderRadius: '4px',
            color: template === 'Modern' ? accentColor : '#374151',
            fontWeight: 600,
            display: 'inline-block',
            marginRight: '6px',
            marginBottom: '6px'
        }}>
            {text}
        </span>
    );

    const renderContent = () => {
        if (template === 'Modern') {
            return (
                <div style={{ display: 'flex', gap: '40px' }}>
                    {/* Sidebar */}
                    <div style={{ flex: '0 0 30%', borderRight: '1px solid #EEE', paddingRight: '20px' }}>
                        {hasSkills() && (
                            <section style={{ marginBottom: '32px' }}>
                                <h3 style={{ ...sectionTitleStyle, borderBottom: 'none', borderLeft: `3px solid ${accentColor}`, paddingLeft: '8px' }}>Expertise</h3>
                                {skills.technical.length > 0 && (
                                    <div style={{ marginBottom: '16px' }}>
                                        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                                            {skills.technical.map((s, i) => <Pill key={i} text={s} />)}
                                        </div>
                                    </div>
                                )}
                                {skills.tools.length > 0 && (
                                    <div>
                                        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                                            {skills.tools.map((s, i) => <Pill key={i} text={s} />)}
                                        </div>
                                    </div>
                                )}
                            </section>
                        )}
                        {hasContent(education) && (
                            <section>
                                <h3 style={{ ...sectionTitleStyle, borderBottom: 'none', borderLeft: `3px solid ${accentColor}`, paddingLeft: '8px' }}>Education</h3>
                                {education.map((edu, idx) => (
                                    <div key={idx} style={{ marginBottom: '16px' }}>
                                        <div style={{ fontSize: '12px', fontWeight: 700 }}>{edu.degree}</div>
                                        <div style={{ fontSize: '11px', opacity: 0.7 }}>{edu.school}</div>
                                        <div style={{ fontSize: '11px', opacity: 0.5 }}>{edu.year}</div>
                                    </div>
                                ))}
                            </section>
                        )}
                    </div>
                    {/* Main Content */}
                    <div style={{ flex: '1' }}>
                        {hasSimpleContent(summary) && (
                            <section style={{ marginBottom: '32px' }}>
                                <h3 style={sectionTitleStyle}>About Me</h3>
                                <p style={{ fontSize: '12px', lineHeight: '1.7', margin: 0, opacity: 0.8 }}>{summary}</p>
                            </section>
                        )}
                        {hasContent(experience) && (
                            <section style={{ marginBottom: '32px' }}>
                                <h3 style={sectionTitleStyle}>Experience</h3>
                                {experience.map((exp, idx) => (
                                    <div key={idx} style={{ marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                            <strong style={{ fontSize: '13px' }}>{exp.role}</strong>
                                            <span style={{ fontSize: '11px', opacity: 0.6 }}>{exp.dates}</span>
                                        </div>
                                        <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '6px' }}>{exp.company}</div>
                                        <p style={{ fontSize: '11px', margin: 0, whiteSpace: 'pre-line', lineHeight: '1.6', opacity: 0.8 }}>{exp.description}</p>
                                    </div>
                                ))}
                            </section>
                        )}
                        {hasContent(projects) && (
                            <section>
                                <h3 style={sectionTitleStyle}>Projects</h3>
                                {projects.map((proj, idx) => (
                                    <div key={idx} style={{ marginBottom: '20px' }}>
                                        <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>{proj.title}</div>
                                        <div style={{ marginBottom: '8px' }}>{proj.techStack?.map((t, i) => <Pill key={i} text={t} />)}</div>
                                        <p style={{ fontSize: '11px', margin: 0, lineHeight: '1.6', opacity: 0.8 }}>{proj.description}</p>
                                    </div>
                                ))}
                            </section>
                        )}
                    </div>
                </div>
            );
        }

        return (
            <>
                {/* Summary */}
                {hasSimpleContent(summary) && (
                    <section style={{ marginBottom: '32px' }}>
                        <h3 style={sectionTitleStyle}>Professional Summary</h3>
                        <p style={{ fontSize: '12px', lineHeight: '1.7', margin: 0, opacity: 0.8 }}>{summary}</p>
                    </section>
                )}

                {/* Experience */}
                {hasContent(experience) && (
                    <section style={{ marginBottom: '32px' }}>
                        <h3 style={sectionTitleStyle}>Professional Experience</h3>
                        {experience.map((exp, idx) => (
                            <div key={idx} style={{ marginBottom: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                                    <strong style={{ fontSize: '14px', color: template === 'Minimal' ? '#111' : accentColor }}>{exp.role}</strong>
                                    <span style={{ fontSize: '11px', color: '#666' }}>{exp.dates}</span>
                                </div>
                                <div style={{ fontStyle: 'italic', fontSize: '12px', marginBottom: '8px', opacity: 0.8 }}>{exp.company}</div>
                                <p style={{ fontSize: '11px', margin: 0, whiteSpace: 'pre-line', lineHeight: '1.7', opacity: 0.8 }}>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {/* Projects */}
                {hasContent(projects) && (
                    <section style={{ marginBottom: '32px' }}>
                        <h3 style={sectionTitleStyle}>Key Projects</h3>
                        {projects.map((proj, idx) => (
                            <div key={idx} style={{
                                marginBottom: '20px',
                                padding: template === 'Minimal' ? '0' : '16px',
                                border: template === 'Minimal' ? 'none' : '1px solid #F3F4F6',
                                borderRadius: '4px'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <strong style={{ fontSize: '14px' }}>{proj.title}</strong>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {proj.githubUrl && <Github size={14} style={{ opacity: 0.4 }} />}
                                        {proj.liveUrl && <ExternalLink size={14} style={{ opacity: 0.4 }} />}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '10px' }}>
                                    {proj.techStack?.map((t, i) => <Pill key={i} text={t} />)}
                                </div>
                                <p style={{ fontSize: '11px', margin: 0, lineHeight: '1.6', opacity: 0.8 }}>{proj.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {/* Education & Skills Grid for Minimal/Classic */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                    {hasContent(education) && (
                        <section>
                            <h3 style={sectionTitleStyle}>Education</h3>
                            {education.map((edu, idx) => (
                                <div key={idx} style={{ marginBottom: '12px' }}>
                                    <strong style={{ fontSize: '12px' }}>{edu.degree}</strong>
                                    <div style={{ fontSize: '11px', opacity: 0.7 }}>{edu.school}</div>
                                    <div style={{ fontSize: '11px', opacity: 0.5 }}>{edu.year}</div>
                                </div>
                            ))}
                        </section>
                    )}
                    {hasSkills() && (
                        <section>
                            <h3 style={sectionTitleStyle}>Skills</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                                {[...skills.technical, ...skills.soft, ...skills.tools].map((s, i) => <Pill key={i} text={s} />)}
                            </div>
                        </section>
                    )}
                </div>
            </>
        );
    };

    return (
        <div className="kn-card resume-container" style={{
            backgroundColor: '#FFFFFF',
            aspectRatio: '1 / 1.414',
            padding: template === 'Minimal' ? '60px 80px' : '40px 60px',
            color: '#111111',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            overflow: 'auto',
            textAlign: 'left',
            borderRadius: 0,
            border: 'none',
            fontFamily: template === 'Minimal' ? 'var(--kn-font-body)' : '"Source Serif 4", serif'
        }}>
            {renderHeader()}
            {renderContent()}
        </div>
    );
};

export default ResumePreview;
