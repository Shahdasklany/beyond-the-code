export type Project = {
    id: number;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    year: string;
    image: string;
    github?: string;
    demo?: string;
    
};

export const projects : Project[] = [
    {
        id: 1,
        title: "Coin Change Visualizer",
        category: "Algorithm Visualization",
        description: 
        "An interactive tool that demonstrates how Dynamic Programming solves the Coin Change problem.",
        technologies: ["Python", "Flask", "JavaScript", "CSS"],
        year: "2026",
        image: "/images/projects/Coin_change/Form.png",
        github: "https://github.com/Shahdasklany/Coin-change-Visualizer",
        demo: "https://coin-change-visualizer-pi.vercel.app",
    },
    {
        id: 2,
        title: "Matrica",
        category: "Machine Learning",
        description:
        "A customer segmentation application that uses K-Means clustering to discover customer groups and patterns.",
        technologies: ["Python", "Streamlit", "Pandas", "Scikit-learn"],
        year: "2026",
        image: "/images/projects/Metrica/customer_overview.png",
        github: "https://github.com/Shahdasklany/ml-customer-segmentation",
    },
    {
        id : 3,
        title: "Projector",
        category: "Web Development",
        description:
        "A bilingual movie discovery application with Arabic and English language support.",
        technologies: ["React", "JavaScript", "TMDB API"],
        year: "2026",
        image: "/images/projects/Projector/Projector.png",
        github: "https://github.com/Shahdasklany/Projector",
        demo: "https://projector-tau-peach.vercel.app",
    },
];