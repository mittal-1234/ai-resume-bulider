export const STEPS = [
    {
        id: '01-problem',
        stepNumber: 1,
        title: "Project Setup & Home Page",
        subtext: "Initialize the project and create the landing experience.",
        defaultArtifact: "Vite + React setup complete. Home page implemented with 'Build a Resume That Gets Read' headline and CTA."
    },
    {
        id: '02-market',
        stepNumber: 2,
        title: "Problem Statement + Builder Skeleton",
        subtext: "Define the core problem and structure the two-column builder layout.",
        defaultArtifact: "Problem: Resistance to manual resume formatting. Builder skeleton: Left form and right preview placeholder."
    },
    {
        id: '03-architecture',
        stepNumber: 3,
        title: "Form Sections & State",
        subtext: "Implement the 7 core resume sections and form state management.",
        defaultArtifact: "Personal Info, Summary, Education, Experience, Projects, Skills, and Links sections implemented with React state."
    },
    {
        id: '04-hld',
        stepNumber: 4,
        title: "Living Preview Component",
        subtext: "Create the visual resume component that reflects state in real-time.",
        defaultArtifact: "ResumePreview component created with premium typography (Serif headings) and minimal layout."
    },
    {
        id: '05-lld',
        stepNumber: 5,
        title: "Data Layer & Persistence",
        subtext: "Handle 'Load Sample Data' and localStorage persistence.",
        defaultArtifact: "JSON sample data generated. Persistence added via useEffect to ensure no data loss on refresh."
    },
    {
        id: '06-build',
        stepNumber: 6,
        title: "Preview Route & Polishing",
        subtext: "Implement the full-page /preview route for a clean final view.",
        defaultArtifact: "/preview route implemented showing the clean B&W resume layout in a printer-friendly container."
    },
    {
        id: '07-test',
        stepNumber: 7,
        title: "Artifacts & Proof Page",
        subtext: "Prepare the submission page with artifact links.",
        defaultArtifact: "/proof route consolidated to show the status of all 8 steps and collect project URLs."
    },
    {
        id: '08-ship',
        stepNumber: 8,
        title: "Ship & Final Review",
        subtext: "Deploy the app and verify all requirements are met.",
        defaultArtifact: "Project 3 complete. All routes verified. Design system strictly followed. Ready for submission."
    }
];
