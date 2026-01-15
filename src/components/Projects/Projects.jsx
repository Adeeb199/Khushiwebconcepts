import React from "react";
import "./Projects.css";

const Projects = ({ projects }) => {
    return (
        <div className="projects-page">
            <h1 className="projects-title">Projects</h1>
            <div className="projects-list">
                {projects.map(project => (
                    <div key={project.id} className="projects-item">
                        <img src={project.image} alt={project.name} className="project-image" />
                        <h2 className="project-name">{project.name}</h2>
                        <p className="project-description">{project.description}</p>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
