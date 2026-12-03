export const site = {
    name: "Nicky Hariniaina",
    role: "Étudiant en informatique et apprenant en philosophie.",
};

export type Segment = { t: string; h?: boolean; href?: string };

export const about = {
    whoami: [
        [{ t: "Hello, I'm Nicky." }],
        [
            { t: "I build " },
            { t: "software and systems", h: true },
            { t: " with " },
            { t: "C/C++", h: true },
            { t: ". But I'm also competent in " },
            { t: "Java", h: true },
            { t: ", " },
            { t: "TypeScript", h: true },
            { t: " and " },
            { t: "Python", h: true },
            { t: "." },
        ],
        [
            { t: "I'm passionate about " },
            {
                t: "OSS, history, science, theology, cybersecurity, volleyball, low level programming, and more",
                h: true,
            },
            { t: "." },
        ],
        [
            { t: "Download my CV " },
            {
                t: "here",
                href: "https://docs.google.com/document/d/1sPgXqzp83k2sNdZRWw6PZvB2JYSg2DULb0pE4uk0u2Y/export?format=pdf",
            },
        ],
    ],
};

export type Project = {
    id: string;
    title: string;
    description: string;
    preview?: string;
    source?: string;
    tags: string[];
    status?: "wip";
};

export const projects: Project[] = [
    {
        id: "taxib",
        title: "taxib",
        description:
            "Tells you which bus to take to get where you want to go in Antananarivo, instead of guessing the route or asking whoever is sitting next to you in the taxi-be.",
        preview: "https://taxib.vercel.app",
        source: "https://github.com/NickyHariniaina/taxib-frontend",
        tags: ["react", "typescript", "vite", "leaflet", "gis", "java"],
        status: "wip",
    },
    {
        id: "brainfart",
        title: "Brainfart",
        description:
            "Real-time multiplayer trivia game with AI-powered mock interviews, rooms with live scoring, global leaderboards, and streaming interview sessions across 26 tech roles.",
        preview: "https://brainfarter.vercel.app",
        source: "https://github.com/NickyHariniaina/Brainfart",
        tags: ["nextjs", "react", "typescript", "prisma", "realtime", "ai"],
    },
    {
        id: "emosion",
        title: "emosion",
        description:
            "Local facial emotion detection for images, webcam streams, and video files, using YuNet face detection plus a ViT emotion classifier with confidence scores. Fully offline, no API keys.",
        source: "https://github.com/NickyHariniaina/emosion",
        tags: ["python", "opencv", "vision", "onnx"],
    },
    {
        id: "nopun",
        title: "nopun",
        description:
            "An interpreted programming language where you cannot use punctuation.",
        preview: "https://nopunc.vercel.app/",
        source: "https://github.com/NickyHariniaina/nopun",
        tags: ["c", "interpreter", "language"],
    },
];
