import React, { useState } from 'react';

export default function ProjectCard({ project }) {
  const { title, description, image, category } = project;
  const [imageError, setImageError] = useState(false);

  // Helper to generate a consistent gradient color based on the title string
  const getGradientStyle = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h1 = Math.abs(hash % 360);
    const h2 = (h1 + 60) % 360;
    return {
      background: `linear-gradient(135deg, hsl(${h1}, 75%, 45%), hsl(${h2}, 85%, 25%))`
    };
  };

  return (
    <article className="project-card" data-testid="project-card">
      <div className="project-card-image-wrapper">
        {image && !imageError ? (
          <img
            src={image}
            alt={title}
            className="project-card-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-card-fallback-image" style={getGradientStyle(title)}>
            <div className="fallback-text-wrapper">
              <span className="fallback-category">{category}</span>
              <span className="fallback-initials">
                {title.split(' ').map(n => n[0]).join('').substring(0, 3).toUpperCase()}
              </span>
            </div>
          </div>
        )}
        <div className="project-card-badge">{category}</div>
      </div>
      <div className="project-card-content">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>
        <div className="project-card-footer">
          <span className="project-card-link">
            View Details
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="arrow-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
