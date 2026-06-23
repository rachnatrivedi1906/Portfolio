import React, { useState } from 'react';

export default function ProjectForm({ onAddProject, categories }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [image, setImage] = useState('');
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Project title is required.';
    }
    if (!description.trim()) {
      newErrors.description = 'Project description is required.';
    }
    
    const selectedCat = category === 'Other' ? customCategory.trim() : category;
    if (!selectedCat) {
      newErrors.category = 'Please select or enter a category.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccessMsg('');
      return;
    }

    // Success - construct project object
    const newProject = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category: selectedCat,
      image: image.trim() || null
    };

    onAddProject(newProject);
    
    // Reset Form
    setTitle('');
    setDescription('');
    setCategory('');
    setCustomCategory('');
    setImage('');
    setErrors({});
    setSuccessMsg('Project added successfully!');

    // Clear success message after 3 seconds
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);
  };

  return (
    <div className="project-form-container" id="add-project-section">
      <div className="form-header">
        <h2 className="form-title">Add New Project</h2>
        <p className="form-subtitle">Share your latest creation with the world by filling out the form details below.</p>
      </div>

      <form onSubmit={handleSubmit} className="project-form" noValidate>
        {successMsg && (
          <div className="form-success-banner" role="alert" data-testid="success-message">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="success-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            <span>{successMsg}</span>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="project-title" className="form-label">Project Title *</label>
          <input
            type="text"
            id="project-title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
            }}
            placeholder="e.g. E-Commerce Platform"
            className={`form-input ${errors.title ? 'error' : ''}`}
          />
          {errors.title && <span className="form-error-msg">{errors.title}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="project-category" className="form-label">Category *</label>
            <select
              id="project-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (errors.category) setErrors(prev => ({ ...prev, category: '' }));
              }}
              className={`form-select ${errors.category ? 'error' : ''}`}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
              <option value="Other">Other / Custom</option>
            </select>
            {errors.category && <span className="form-error-msg">{errors.category}</span>}
          </div>

          {category === 'Other' && (
            <div className="form-group animate-fade-in">
              <label htmlFor="project-custom-category" className="form-label">Custom Category Name *</label>
              <input
                type="text"
                id="project-custom-category"
                value={customCategory}
                onChange={(e) => {
                  setCustomCategory(e.target.value);
                  if (errors.category) setErrors(prev => ({ ...prev, category: '' }));
                }}
                placeholder="e.g. Web3, Machine Learning"
                className={`form-input ${errors.category ? 'error' : ''}`}
              />
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="project-image" className="form-label">Image URL (Optional)</label>
          <input
            type="url"
            id="project-image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="e.g. https://images.unsplash.com/photo-..."
            className="form-input"
          />
          <span className="form-help-text">Leave blank to automatically generate a beautiful gradient placeholder card.</span>
        </div>

        <div className="form-group">
          <label htmlFor="project-description" className="form-label">Description *</label>
          <textarea
            id="project-description"
            rows="4"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) setErrors(prev => ({ ...prev, description: '' }));
            }}
            placeholder="A brief overview of your project, technical stack used, and the problem it solves..."
            className={`form-textarea ${errors.description ? 'error' : ''}`}
          />
          {errors.description && <span className="form-error-msg">{errors.description}</span>}
        </div>

        <button type="submit" className="btn-primary form-submit-btn" id="submit-project-btn">
          Add Project to Showcase
        </button>
      </form>
    </div>
  );
}
