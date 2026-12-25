import type { Project } from "@/data/projects";
import Image from "next/image";

type ProjectCardProps = {
    project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="project-card">
            <div className="project-image">
                <Image 
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                />
            </div>    
            
            <div className="project-card-top">
                <span> {project.category} </span>
                <span> {project.year} </span>
            </div>

            <h3> {project.title} </h3>

            <p> {project.description} </p>

            <div className="project-technologies">
                {project.technologies.map((technology) =>(
                    <span key={technology}>{technology}</span>
                ))}
            </div>

            <div className="project-links">
                {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                        GitHub ↗
                    </a>
                )}

                {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        Live Demo ↗
                    </a>
                )}
            </div>
        </article>
    );
}