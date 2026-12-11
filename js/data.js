/* =========================================
   1. PORTFOLIO CONTENT DATA
========================================= */

const typingRoles = [
    "Computer Science & Engineering Student",
    "Agentic AI & GenAI Developer",
    "Full-Stack Web Developer",
    "Problem Solver & Tech Explorer"
];

const skillData = [
    {
        category: "Frontend Development",
        skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "3D CSS"]
    },
    {
        category: "Programming & Core CS",
        skills: ["Python", "C", "Java", "Data Structures", "Algorithms"]
    },
    {
        category: "Database & Dev Tools",
        skills: ["SQL", "Git", "GitHub", "REST APIs", "Linux"]
    },
    {
        category: "AI & Emerging Technologies",
        skills: ["Agentic AI", "Generative AI", "Prompt Engineering", "AI/ML", "Local LLMs"]
    }
];

const projectData = [
    {
        title: "Portfolios",
        description: "A curated showcase of modern, responsive 3D interactive web portfolios engineered with modular HTML, CSS, and JavaScript architecture.",
        technologies: ["HTML5", "CSS3", "JavaScript", "3D Tilt", "Responsive UI"],
        status: "Completed",
        codeSnippet: "deployPortfolios(['Sudip Pandit', 'Pinki Pandit'], { status: 'LIVE' })",
        subPortfolios: [
            {
                name: "Sudip Pandit Portfolio",
                role: "CS & AI Engineer Portfolio",
                demo: "https://sudippanditsvu-rgb.github.io/sudip-portfolio/",
                github: "https://github.com/sudippanditsvu-rgb/sudip-portfolio"
            },
            {
                name: "Pinki Pandit Portfolio",
                role: "Personal Portfolio Website",
                demo: "https://sudippanditsvu-rgb.github.io/pinki-pandit-portfolio/",   
                github: "https://github.com/sudippanditsvu-rgb/pinki-pandit-portfolio"  
            }
        ]
    },
    {
        title: "PromptTrace",
        description: "A complete Generative AI prompt experimentation, latency tracing, and structured evaluation assistant built with Python to benchmark LLM outputs.",
        technologies: ["Python", "Generative AI", "Prompt Evaluation", "LLM Tracing"],
        status: "Completed",
        codeSnippet: "trace = PromptTrace.evaluate(prompt_v2, metrics=['accuracy', 'latency'])",
        demo: "",   // <-- PromptTrace Live URL yahan paste karein
        github: "https://github.com/sudippanditsvu-rgb/prompttrace"
    },
    {
        title: "Sovereign On-Prem Agentic AI Workbench",
        description: "A privacy-first, locally hosted agentic AI workbench enabling autonomous multi-step reasoning, tool execution, and private document workflows on-premise.",
        technologies: ["Python", "Agentic AI", "Local LLMs", "RAG", "System Architecture"],
        status: "In Progress",
        codeSnippet: "agent.orchestrate(mode='sovereign_onprem', privacy=True)",
        demo: "",
        github: "https://github.com/sudippanditsvu-rgb/sovereign-onprem-agentic-ai-workbench"
    }
];

const internshipData = [
    {
        title: "IoT Internship",
        company: "ARDENT Computech",
        duration: "7 Days",
        description: "Worked on a Smart Street Lighting System using IoT sensors, hardware components and automation.",
        technologies: ["IoT", "Sensors", "Automation"],
        certificateLink: ""
    },
    {
        title: "Android Development Internship",
        company: "ARDENT Computech",
        duration: "1 Dec 2023 – 30 Dec 2023",
        description: "Worked on an Android News App using Java, including news categories and API-based news fetching.",
        technologies: ["Java", "Android", "API"],
        certificateLink: "https://certificate.ardentsoftware.co.in/generate/86497"
    },
    {
        title: "Data Analysis Internship",
        company: "ARDENT Computech",
        duration: "10 Aug 2025 – 10 Nov 2025",
        description: "Completed an internship in Data Analysis at ARDENT Computech.",
        technologies: ["Data Analysis", "Python", "SQL"],
        certificateLink: "https://certificate.ardentsoftware.co.in/generate/187061"
    }
];