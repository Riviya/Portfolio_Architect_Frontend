import React, { useState, useEffect } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { projectService } from '../../services/api';
import './ProjectModal.css';

const ProjectModal = ({ projectId, onClose }) => {
    const [project, setProject] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                setLoading(true);
                const response = await projectService.getProjectById(projectId);
                setProject(response.data.data);
                setCurrentImageIndex(0);
            } catch (err) {
                setError('Failed to load project details');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (projectId) fetchProject();
    }, [projectId]);

    const handlePrevImage = () => {
        if (project?.galleryImageUrls?.length > 0) {
            setCurrentImageIndex(
                (prev) => (prev - 1 + project.galleryImageUrls.length) % project.galleryImageUrls.length
            );
        }
    };

    const handleNextImage = () => {
        if (project?.galleryImageUrls?.length > 0) {
            setCurrentImageIndex((prev) => (prev + 1) % project.galleryImageUrls.length);
        }
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="project-modal-backdrop" onClick={handleBackdropClick}>
            <div className="project-modal">
                <button className="project-modal-close" onClick={onClose} aria-label="Close modal">
                    <FaTimes size={24} />
                </button>

                {loading && <div className="modal-loading">Loading...</div>}
                {error && <div className="modal-error">{error}</div>}

                {!loading && !error && project && (
                    <div className="project-modal-content">
                        {/* Main Image */}
                        <div className="modal-image-section">
                            {project.coverImageUrl && (
                                <img src={project.coverImageUrl} alt={project.title} className="modal-main-image" />
                            )}
                        </div>

                        {/* Details Section */}
                        <div className="modal-details-section">
                            <h2 className="modal-title">{project.title}</h2>
                            <p className="modal-description">{project.description}</p>

                            {/* Gallery */}
                            {project.galleryImageUrls && project.galleryImageUrls.length > 0 && (
                                <div className="modal-gallery">
                                    <h3 className="gallery-title">Gallery</h3>

                                    <div className="gallery-viewer">
                                        <img
                                            src={project.galleryImageUrls[currentImageIndex]}
                                            alt={`Gallery ${currentImageIndex + 1}`}
                                            className="gallery-image"
                                        />
                                        {project.galleryImageUrls.length > 1 && (
                                            <>
                                                <button
                                                    className="gallery-nav gallery-prev"
                                                    onClick={handlePrevImage}
                                                    aria-label="Previous image"
                                                >
                                                    <FaChevronLeft size={20} />
                                                </button>
                                                <button
                                                    className="gallery-nav gallery-next"
                                                    onClick={handleNextImage}
                                                    aria-label="Next image"
                                                >
                                                    <FaChevronRight size={20} />
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {/* Gallery Thumbnails */}
                                    <div className="gallery-thumbnails">
                                        {project.galleryImageUrls.map((image, index) => (
                                            <img
                                                key={index}
                                                src={image}
                                                alt={`Thumbnail ${index + 1}`}
                                                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                                                onClick={() => setCurrentImageIndex(index)}
                                            />
                                        ))}
                                    </div>

                                    <p className="gallery-counter">
                                        {currentImageIndex + 1} / {project.galleryImageUrls.length}
                                    </p>
                                </div>
                            )}

                            {/* Metadata */}
                            <div className="modal-metadata">
                                {project.createdAt && (
                                    <p className="metadata-item">
                                        <strong>Created:</strong> {new Date(project.createdAt).toLocaleDateString()}
                                    </p>
                                )}
                                {project.updatedAt && (
                                    <p className="metadata-item">
                                        <strong>Updated:</strong> {new Date(project.updatedAt).toLocaleDateString()}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectModal;
