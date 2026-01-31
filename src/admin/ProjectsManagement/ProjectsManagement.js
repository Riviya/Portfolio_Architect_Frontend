import React, { useEffect, useState } from 'react';
import { projectService } from '../../services/api';
import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';
import './ProjectsManagement.css';

const ProjectsManagement = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ title: '', description: '', coverImage: null });
    const [selectedProject, setSelectedProject] = useState(null);
    const [galleryFile, setGalleryFile] = useState(null);
    const [coverImagePreview, setCoverImagePreview] = useState(null);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await projectService.getAllProjects();
            setProjects(response.data.data || []);
        } catch (err) {
            setError('Failed to load projects');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCoverImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, coverImage: file }));
            const reader = new FileReader();
            reader.onloadend = () => {
                setCoverImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmitProject = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.description.trim()) {
            setError('Title and description are required');
            return;
        }

        try {
            setError('');
            if (editingId) {
                await projectService.updateProject(editingId, {
                    title: formData.title,
                    description: formData.description
                });
                setSuccess('Project updated successfully!');
            } else {
                await projectService.createProject(
                    formData.title,
                    formData.description,
                    formData.coverImage
                );
                setSuccess('Project created successfully!');
            }
            setFormData({ title: '', description: '', coverImage: null });
            setCoverImagePreview(null);
            setEditingId(null);
            setShowForm(false);
            await fetchProjects();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save project');
        }
    };

    const handleEditProject = (project) => {
        setEditingId(project.id);
        setFormData({ title: project.title, description: project.description, coverImage: null });
        setShowForm(true);
    };

    const handleDeleteProject = async (id) => {
        if (window.confirm('Are you sure? This will delete all project images.')) {
            try {
                setError('');
                await projectService.deleteProject(id);
                setSuccess('Project deleted successfully!');
                await fetchProjects();
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to delete project');
            }
        }
    };

    const handleSelectProject = async (project) => {
        setSelectedProject(project);
    };

    const handleAddGalleryImage = async (projectId) => {
        if (!galleryFile) return;

        try {
            setError('');
            await projectService.addGalleryImage(projectId, galleryFile);
            setSuccess('Gallery image added successfully!');
            setGalleryFile(null);
            const response = await projectService.getProjectById(projectId);
            setSelectedProject(response.data.data);
            await fetchProjects();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add gallery image');
        }
    };

    const handleDeleteGalleryImage = async (projectId, imageId) => {
        if (window.confirm('Delete this image?')) {
            try {
                setError('');
                await projectService.deleteGalleryImage(projectId, imageId);
                setSuccess('Gallery image deleted successfully!');
                const response = await projectService.getProjectById(projectId);
                setSelectedProject(response.data.data);
                await fetchProjects();
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to delete gallery image');
            }
        }
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ title: '', description: '', coverImage: null });
        setCoverImagePreview(null);
    };

    if (loading) {
        return <div className="management-container"><div className="loading">Loading projects...</div></div>;
    }

    return (
        <div className="management-container">
            <div className="management-header">
                <h2 className="management-title">Projects Management</h2>
                <button onClick={() => setShowForm(true)} className="btn btn-primary">
                    <FaPlus /> Add New Project
                </button>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            {/* Add/Edit Form */}
            {showForm && (
                <div className="management-section">
                    <h3 className="section-title">{editingId ? 'Edit Project' : 'Create New Project'}</h3>
                    <form onSubmit={handleSubmitProject} className="form">
                        <div className="form-group">
                            <label htmlFor="title" className="form-label">Title *</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                className="form-input"
                                value={formData.title}
                                onChange={handleInputChange}
                                placeholder="Project title"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description" className="form-label">Description *</label>
                            <textarea
                                id="description"
                                name="description"
                                className="form-textarea"
                                value={formData.description}
                                onChange={handleInputChange}
                                placeholder="Project description"
                                rows="4"
                            />
                        </div>

                        {!editingId && (
                            <div className="form-group">
                                <label htmlFor="coverImage" className="form-label">Cover Image (Optional)</label>
                                <input
                                    type="file"
                                    id="coverImage"
                                    accept="image/*"
                                    onChange={handleCoverImageChange}
                                    className="form-file"
                                />
                                {coverImagePreview && (
                                    <div className="image-preview">
                                        <img src={coverImagePreview} alt="Preview" className="preview-image" />
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="button-group">
                            <button type="submit" className="btn btn-primary">
                                {editingId ? 'Update Project' : 'Create Project'}
                            </button>
                            <button type="button" onClick={handleCancelForm} className="btn btn-secondary">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Projects List */}
            <div className="projects-list">
                {projects.length > 0 ? (
                    projects.map(project => (
                        <div key={project.id} className="project-item">
                            {project.coverImageUrl && (
                                <img src={project.coverImageUrl} alt={project.title} className="project-thumbnail" />
                            )}
                            <div className="project-info">
                                <h4 className="project-item-title">{project.title}</h4>
                                <p className="project-item-desc">{project.description.substring(0, 100)}...</p>
                                {project.createdAt && (
                                    <p className="project-date">
                                        Created: {new Date(project.createdAt).toLocaleDateString()}
                                    </p>
                                )}
                            </div>
                            <div className="project-actions">
                                <button onClick={() => handleSelectProject(project)} className="btn btn-sm btn-info">
                                    View Gallery
                                </button>
                                <button onClick={() => handleEditProject(project)} className="btn btn-sm btn-primary">
                                    <FaEdit /> Edit
                                </button>
                                <button onClick={() => handleDeleteProject(project.id)} className="btn btn-sm btn-danger">
                                    <FaTrash /> Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="empty-message">No projects yet. Create one to get started!</p>
                )}
            </div>

            {/* Gallery Management */}
            {selectedProject && (
                <div className="management-section gallery-section">
                    <div className="gallery-header">
                        <h3 className="section-title">Gallery - {selectedProject.title}</h3>
                        <button onClick={() => setSelectedProject(null)} className="btn btn-sm btn-secondary">
                            Close
                        </button>
                    </div>

                    {selectedProject.galleryImageUrls && selectedProject.galleryImageUrls.length > 0 ? (
                        <>
                            <div className="gallery-grid">
                                {selectedProject.galleryImageUrls.map((imageUrl, index) => (
                                    <div key={index} className="gallery-item">
                                        <img src={imageUrl} alt={`Gallery ${index + 1}`} className="gallery-thumbnail" />
                                        <button
                                            onClick={() => handleDeleteGalleryImage(selectedProject.id, index)}
                                            className="btn btn-sm btn-danger"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <p className="gallery-counter">
                                {selectedProject.galleryImageUrls.length} / 5 images
                            </p>
                        </>
                    ) : (
                        <p className="empty-message">No gallery images yet.</p>
                    )}

                    {selectedProject.galleryImageUrls?.length < 5 && (
                        <div className="add-gallery-section">
                            <div className="form-group">
                                <label htmlFor="galleryFile" className="form-label">Add Image</label>
                                <input
                                    type="file"
                                    id="galleryFile"
                                    accept="image/*"
                                    onChange={(e) => setGalleryFile(e.target.files[0])}
                                    className="form-file"
                                />
                            </div>
                            <button
                                onClick={() => handleAddGalleryImage(selectedProject.id)}
                                disabled={!galleryFile}
                                className="btn btn-primary"
                            >
                                Add to Gallery
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProjectsManagement;
