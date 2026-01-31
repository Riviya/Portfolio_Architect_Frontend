import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project, onClick }) => {
    const truncateText = (text, maxLength) => {
        if (text.length > maxLength) {
            return text.substring(0, maxLength) + '...';
        }
        return text;
    };

    return (
        <div className="project-card" onClick={onClick}>
            <div className="project-card-image">
                {project.coverImageUrl && (
                    <img src={project.coverImageUrl} alt={project.title} />
                )}
            </div>
            <div className="project-card-content">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-description">
                    {truncateText(project.description, 100)}
                </p>
            </div>
            <div className="project-card-overlay">
                <button className="project-card-button">View Details</button>
            </div>
        </div>
    );
};

export default ProjectCard;
