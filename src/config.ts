import { withBase } from "./utils/basePath";

export const config = {
    developer: {
        name: "AYOUB",
        fullName: "AYOUB NACER",
        title: "Full Stack Web Developer",
        description: "Full Stack Web Developer crafting modern digital experiences"
    },
    social: {
        github: "https://github.com/AYOUBNACER99/AYOUB",
        email: "ayoubnacerayoubnacer@gmail.com",
        location: "Fès, Maroc"
    },
    about: {
        title: "About Me",
        description: "Hello! I'm a Full Stack Developer with a passion for creating beautiful and functional web applications. My journey in web development started with a curiosity for how things work on the internet, and it has evolved into a professional career where I blend creativity with technical expertise. I specialize in modern web technologies and have a strong foundation in both front-end and back-end development. My approach to development focuses on creating clean, efficient, and maintainable code while ensuring an exceptional user experience. 3+ Years Experience, 20+ Projects Completed, and 15+ Happy Clients."
    },
    experiences: [
        {
            position: "Freelance Full Stack & UI/UX Designer",
            company: "Freelance",
            period: "3+ Years",
            location: "Fès, Maroc",
            description: "Conception d'interfaces web ergonomiques (UI/UX) avec Figma et Adobe XD. Développement d'applications web complètes (Front-End & Back-End) pour différents clients. Gestion de projets, respect des délais et communication directe avec les clients.",
            responsibilities: [
                "Conception d'interfaces web ergonomiques (UI/UX) avec Figma et Adobe XD.",
                "Développement d'applications web complètes (Front-End & Back-End) pour différents clients.",
                "Gestion de projets, respect des délais et communication directe avec les clients."
            ],
            technologies: ["Figma", "Adobe XD", "Front-End", "Back-End", "Gestion de projets"]
        },
        {
            position: "Développement Digital (FullStack)",
            company: "OFPPT",
            period: "2026",
            location: "Fès, Maroc",
            description: "OFPPT — Développement Digital (FullStack) — 2026",
            responsibilities: [
                "Développement Digital (FullStack)"
            ],
            technologies: ["FullStack"]
        },
        {
            position: "Baccalauréat",
            company: "Lycée Sidi Harazem",
            period: "—",
            location: "Fès, Maroc",
            description: "Baccalauréat — Lycée Sidi Harazem",
            responsibilities: [
                "Baccalauréat"
            ],
            technologies: []
        }
    ],
    projects: [
        {
            id: 1,
            title: "BRIKOOL",
            category: "Local Project / Private Project",
            technologies: "React, Laravel, MySQL, Capacitor, Docker",
            image: withBase("/images/brikol.jpg"),
            description: "A full-stack service marketplace application connecting clients with skilled workers for home and professional services. The platform includes booking, real-time chat, ratings, profiles, location-based services, and an administration dashboard.",
            link: ""
        },
        {
            id: 2,
            title: "Car Rental Website",
            category: "Local Project / Private Project",
            technologies: "HTML5, CSS3, JavaScript, PHP, MySQL",
            image: withBase("/images/car-rental.jpg"),
            description: "A modern car rental website designed to showcase available vehicles and provide customers with an easy and intuitive rental experience through a responsive interface.",
            link: ""
        },
        {
            id: 3,
            title: "Visit Sefrou",
            category: "Personal Project / Morocco",
            technologies: "HTML5, CSS3, JavaScript, Responsive Design",
            image: withBase("/images/visitsefrou.jpg"),
            description: "A tourism website dedicated to discovering Sefrou, showcasing its attractions, culture, history, and local experiences through a modern and responsive design.",
            link: "https://visitsefrou.com/"
        }
    ],
    contact: {
        email: "ayoubnacerayoubnacer@gmail.com",
        github: "https://github.com/AYOUBNACER99/AYOUB",
        linkedin: "https://fr.linkedin.com/",
        formAction: "https://formsubmit.co/ayoubnacerayoubnacer@gmail.com",
        formEndpoint: "https://formsubmit.co/ajax/ayoubnacerayoubnacer@gmail.com",
        cv: withBase("/lastversionCV.pdf")
    },
    skills: {
        develop: {
            title: "FULL STACK DEVELOPER",
            description: "Building responsive and dynamic web applications",
            details: "I specialize in modern web technologies and have a strong foundation in both front-end and back-end development. My approach to development focuses on creating clean, efficient, and maintainable code while ensuring an exceptional user experience.",
            tools: ["HTML5", "CSS3", "JavaScript", "React", "Vue.js", "Node.js", "PHP", "Python", "MySQL"]
        },
        design: {
            title: "TOOLS & SOFT SKILLS",
            description: "Creating robust server-side solutions and collaborative workflows",
            details: "Crafting mobile-first user experiences. Finding efficient solutions to complex challenges. Collaboration, communication, and conflict resolution are part of how I work.",
            tools: ["Git", "Docker", "AWS", "Linux", "Problem Solving", "Team Work", "Communication", "Leadership", "Adaptability", "Time Management"]
        }
    }
};
