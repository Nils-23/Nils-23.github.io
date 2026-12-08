export const profile = {
    name: "AKONKWA LWAMBWA NILS",
    title: "Software Engineer",
    tagline: "Building resilient systems at the intersection of automation, ML, and product.",
    description: "Software Engineer with hands-on experience building real-world systems across automation, applied ML, and product engineering. I prioritize discipline, long-term thinking, and calm confidence.",
    social: {
        email: "nilsako8@gmail.com",
        github: "https://github.com/Nils-23",
        linkedin: "https://www.linkedin.com/in/akonkwa-lwambwa-65188b34a/",
        resume: "/resume.pdf", // Path to the resume PDF
    },
};

export const about = {
    intro: "I'm a software engineer and a final-year Software Engineering student at USIU-Africa in Nairobi.",
    philosophy: [
        "I build web and mobile apps and automate manual work, most recently reporting and attendance systems for OGEFREM's office in Walvis Bay.",
        "I speak French (native), English (fluent) and Swahili (fluent).",
    ],
};

export const projects = [
    {
        slug: "eventas-nairobi",
        title: "Eventas",
        description: "A mobile app for finding nightlife and events in Nairobi, with a live heatmap showing where the crowds are right now.",
        status: "Live",
        tech: ["React Native", "Expo", "TypeScript", "Firebase", "Google Maps API"],
        liveUrl: "https://www.eventas.live/",
        sourceUrl: "https://github.com/Nils-23/Eventa",
        image: "/images/projects/eventas.png", // Optional screenshot placeholder
        imageFit: "contain",
        details: {
            problem: "Discovering nightlife events in Nairobi was fragmented; users wanted to know real-time event density and crowd levels.",
            approach: "Designed a mobile app with React Native/Expo, utilizing custom Google Maps components, Firebase Firestore, and Cloud Functions to calculate and render real-time crowd heatmaps based on active GPS presence.",
            outcome: "Streamlined event discovery by showing users active hotspots and live activity spikes.",
            learnings: "Orchestrating background location signals efficiently requires careful power-consumption optimization and reliable geofencing.",
        },
    },
    {
        slug: "studentbite",
        title: "StudentBite",
        description: "Helps university students eat well on a tight budget by building a 7-day meal plan from local food prices and tracking how much food money is left.",
        status: "Live",
        tech: ["JavaScript (ES Modules)", "Cloud Firestore", "HTML5", "CSS3", "Open Price Engine API"],
        liveUrl: "https://akonkwalwambwanils.me/StudentBite/",
        sourceUrl: "https://github.com/Nils-23/StudentBite",
        image: "/images/projects/StudentBite.png",
        imageFit: "contain",
        details: {
            problem: "College students struggle to balance nutrition and budget constraints while adjusting to regional food price fluctuations.",
            approach: "Built a framework-free SPA using vanilla JS and Cloud Firestore with budget-tiered meal planning, live price syncing via Open Price Engine API, auto-aggregated grocery lists, and an event-based food cash ledger with overdraft forecasting.",
            outcome: "Delivered a complete, responsive application with interactive demo accounts, DRI-based nutrition analytics, and printable weekly plans.",
            learnings: "Building pure modular JS applications without frameworks emphasizes clean state orchestration, efficient DOM manipulation, and strict security rule design in Cloud Firestore.",
        },
    },
    {
        slug: "ogefrem-report-automation",
        title: "Monthly Report Automation",
        description: "Turns the OGEFREM Walvis Bay office's Google Sheets data into finished monthly reports in Google Docs, replacing manual compilation; already adapted to the office's new report format.",
        status: "Completed",
        tech: ["Google Apps Script", "Google Sheets", "Google Docs"],
        details: {
            problem: "Monthly reports at the Walvis Bay office were compiled by hand.",
            approach: "Built an Apps Script automation on top of Google Sheets that generates each monthly report as a Google Doc, then reworked it when the office moved to a new monthly report format.",
            outcome: "Replaced manual compilation of the monthly reports.",
            learnings: "Report formats change, so reporting automation has to be easy to adapt.",
        },
    },
    {
        slug: "ogefrem-attendance-system",
        title: "Staff Attendance System",
        description: "Lets OGEFREM Walvis Bay staff check in only from the office, requires proof for every absence, marks missing check-ins as absent, and feeds a locked daily \"Mouvement du Personnel\" report in real time.",
        status: "Pilot",
        tech: ["Google Apps Script", "Google Workspace", "Google Drive"],
        details: {
            problem: "Staff attendance and the daily \"Mouvement du Personnel\" report were maintained by hand in spreadsheets.",
            approach: "Designed a system where staff check in daily only from the office location, absences require an uploaded proof stored in Drive, a missing check-in is recorded as an absence, and the daily report is fed in real time and locked against edits.",
            outcome: "Piloted at the OGEFREM Walvis Bay office.",
            learnings: "Rules that are enforced by the system (location, proof, lock) are more reliable than rules that depend on people remembering them.",
        },
    },
    {
        slug: "cmrs-mining-cooperative",
        title: "Investor-Facing Mining Cooperative Website",
        description: "The public website of Rising Star Minerals, a mining cooperative in eastern DRC, presenting its operations, services and materials to investors and partners.",
        status: "Completed",
        tech: ["React", "Next.js", "Tailwind CSS"],
        sourceUrl: "https://github.com/Nils-23/CMRS",
        image: "/images/projects/cmrs.png", // Optional screenshot placeholder
        details: {
            problem: "CMRS needed a digital presence that communicated trust, scale, and professionalism to international investors.",
            approach: "Built a high-performance, accessible site with clear messaging focused on business value and technical execution.",
            outcome: "Established a strong digital footprint that serves as a key asset in investor relations.",
            learnings: "For B2B/Investor sites, clarity and performance outweigh flashy design.",
        },
    },
    {
        slug: "swahili-conversational-ai",
        title: "Swahili Slang Conversational Bot",
        description: "A chatbot that explains and translates Swahili slang for learners and non-native speakers, since standard translation tools can't keep up with how the language is actually spoken.",
        status: "Completed",
        tech: ["PyTorch", "Hugging Face", "FastAPI", "Ollama3"],
        sourceUrl: "https://github.com/Nils-23/SWAHILI_BOT",
        image: "/images/projects/Swahili-bot.png", // Optional screenshot placeholder
        imageFit: "contain",
        details: {
            problem: "Most LLMs lack high-quality support for African languages like Swahili, limiting accessibility.",
            approach: "Fine-tuned quantized LLaMA and Distil models on high-quality Swahili datasets. Optimized for offline/low-resource deployment to ensure cost-effectiveness.",
            outcome: "Achieved fluent conversational capabilities with significant reduction in inference costs compared to commercial APIs.",
            learnings: "Data quality is paramount for low-resource language fine-tuning. Quantization is essential for edge deployment.",
        },
    },
    {
        slug: "hairstyle-try-on",
        title: "Hairstyle Try-On App",
        description: "A web app that lets Black men preview a haircut on their own photo before going to the barber, built on a dataset curated for Black hair textures.",
        status: "Completed",
        tech: ["Stable Diffusion", "Python", "React Native"],
        sourceUrl: "https://github.com/Nils-23/AI-Powered-Hairstyle-Try-On-Application",
        image: "/images/projects/hairstyle-tryon.png", // Optional screenshot placeholder
        details: {
            problem: "Existing virtual try-on solutions perform poorly on black hair textures and styles due to dataset bias.",
            approach: "Curated a dataset specifically for black men's hairstyles. Fine-tuned generative models to accurately render texture and fit.",
            outcome: "A tailored mobile experience that allows users to visualize styles accurately, improving user confidence.",
            learnings: "Representation in ML datasets directly impacts product viability for diverse user bases.",
        },
    },
    {
        slug: "telegram-loan-system",
        title: "Human-in-the-Loop Telegram Loan System",
        description: "A loan workflow for Campus Kash, a student lending venture, that automates routine steps and sends risky loan decisions to a person for approval on Telegram.",
        status: "In Progress",
        tech: ["n8n", "Telegram API", "Node.js", "Docker"],
        sourceUrl: "https://github.com/Nils-23/CampusCash",
        image: "/images/projects/telegram-loan.png", // Optional screenshot placeholder
        details: {
            problem: "Managing micro-loans requires automated processing but high-stakes decisions need human oversight.",
            approach: "Designed a hybrid system using n8n workflows that orchestrate the loan process. Routine tasks are automated, while critical risk assessments trigger a Telegram bot to request human approval.",
            outcome: "Streamlined loan processing while maintaining strict risk controls. The system allows for rapid scaling of loan volume without losing the safety of manual review.",
            learnings: "Orchestrating async human-machine interaction requires robust state management and timeout handling.",
        },
    },
];

export const certifications = [
    {
        slug: "datacamp-associate-ai-engineer-for-developers",
        name: "Associate AI Engineer for Developers",
        issuer: "DataCamp",
        type: "Career Track",
        date: "August 2026",
        credentialUrl:
            "https://www.datacamp.com/completed/statement-of-accomplishment/track/ef0873b329220302174facc6e123dd5a2f90d687",
        certificateUrl: "/Certificates/datacamp-associate-ai-engineer.pdf",
        stats: { courses: 10, projects: 2, hours: 29 },
        skills: [
            "OpenAI API",
            "Prompt Engineering",
            "Embeddings & RAG",
            "LangChain",
            "Pinecone",
            "Hugging Face",
            "MCP",
            "LLMOps",
        ],
    },
    {
        slug: "cisco-intro-cybersecurity",
        name: "Introduction to Cybersecurity",
        issuer: "Cisco Networking Academy",
        type: "Course",
        date: "February 2024",
        certificateUrl: "/Certificates/cisco-intro-cybersecurity.pdf",
        skills: [
            "Threat Landscape",
            "Network Security",
            "Attack Vectors",
            "Data Protection",
            "Security Best Practices",
        ],
    },
    {
        slug: "cisco-it-essentials",
        name: "IT Essentials: PC Hardware and Software",
        issuer: "Cisco Networking Academy",
        type: "Course",
        date: "December 2022",
        certificateUrl: "/Certificates/cisco-it-essentials.pdf",
        skills: [
            "Hardware Fundamentals",
            "Operating Systems",
            "Networking Basics",
            "Troubleshooting",
        ],
    },
];

export const skills = {
    languages: ["TypeScript", "Python", "SQL", "HTML/CSS"],
    frameworks: ["React", "Next.js", "Node.js", "FastAPI", "React Native"],
    ml_data: ["PyTorch", "Hugging Face", "LLMs", "Stable Diffusion"],
    ai: ["OpenAI API", "RAG", "LangChain", "Prompt Engineering"],
    automation: ["n8n", "Google Apps Script", "Google Workspace (Sheets, Docs, Drive)", "Workflow Automation", "Docker", "Git", "CI/CD"],
    databases_cloud: ["MongoDB", "Firebase", "AWS (Basic)", "Netlify"],
    systems: ["Systems Analysis", "Requirements Gathering", "Project Proposals", "Technical Documentation"],
};
