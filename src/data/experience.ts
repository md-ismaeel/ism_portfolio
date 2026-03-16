import { type Experience } from "@/types/index";
import itux from "@/assets/logo-itux.webp"
import geekster from "@/assets/Logo.svg"

export const experiences: Experience[] = [
    {
        id: "junior-fullstack-dev",
        company: "iTUX Solution",
        position: "Jr. Full Stack Developer",
        duration: "11-2024 - Present (6 months internship included)",
        description: [
            "Completed a 6-month internship focused on full stack web development using the MERN stack",
            "Contributed to building and maintaining scalable web applications with real-world client requirements",
            "Implemented responsive UI components using React, Next.js, and Tailwind CSS",
            "Worked on backend development with Node.js, Express.js, and integrated RESTful APIs",
            "Collaborated with senior developers, participated in code reviews, and followed best practices for clean, maintainable code",
            "Gained hands-on experience with Git, GitHub, and deployment workflows",
        ],
        technologies: [
            "MongoDB",
            "Express.js",
            "React",
            "Node.js",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "PostgreSQL",
            "Git",
            "GitHub",
        ],
        current: true,
        logo: itux,
    },
    {
        id: "mern-training",
        company: "Geekster Training Program",
        position: "MERN Stack Trainee",
        duration: "09-2023 - 09-2024",
        description: [
            "Completed hands-on training in MERN stack development (MongoDB, Express.js, React, Node.js)",
            "Built and deployed multiple full-stack applications during training, including CRUD apps, authentication systems, and e-commerce prototypes",
            "Gained experience in RESTful API development, state management with Redux, and integration of third-party APIs",
            "Explored modern frameworks like Next.js for server-side rendering and TypeScript for type-safe development",
            "Practiced responsive UI design with Tailwind CSS and Bootstrap",
            "Worked with Git & GitHub for version control and project collaboration",
        ],
        technologies: [
            "MongoDB",
            "Express.js",
            "React",
            "Node.js",
            "Next.js",
            "TypeScript",
            "Redux",
            "Tailwind CSS",
            "Bootstrap",
            "Git",
            "GitHub",
        ],
        current: false,
        logo: geekster,
    },
];
