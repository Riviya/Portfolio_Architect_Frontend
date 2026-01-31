import React, { useEffect, useState } from 'react';
import { projectService, profileService } from '../../services/api';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import './Projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [sectionHeader, setSectionHeader] = useState('Featured Projects');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedProjectId, setSelectedProjectId] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Fetch section header from profile
            const profileRes = await profileService.getProfile();
            if (profileRes.data.data.sectionHeader) {
                setSectionHeader(profileRes.data.data.sectionHeader);
            }

            // Fetch projects
            const projectsRes = await projectService.getAllProjects();
            setProjects(projectsRes.data.data || []);
        } catch (err) {
            setError('Failed to load projects');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (error) {
        return (
            <section className="projects" id="projects">
                <div className="projects-error">{error}</div>
            </section>
        );
    }

    return (
        <section className="projects" id="projects">
            <div className="projects-container">
                <div className="projects-header">
                    <h2 className="projects-title">{sectionHeader}</h2>
                    <div className="projects-divider"></div>
                </div>

                {loading ? (
                    <div className="projects-loading">Loading projects...</div>
                ) : projects.length > 0 ? (
                    <div className="projects-grid">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onClick={() => setSelectedProjectId(project.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="projects-empty">No projects available yet.</p>
                )}
            </div>

            {selectedProjectId && (
                <ProjectModal
                    projectId={selectedProjectId}
                    onClose={() => setSelectedProjectId(null)}
                />
            )}
        </section>
    );
};

export default Projects;
