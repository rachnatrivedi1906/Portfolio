import React from 'react';
import ProjectCard from './ProjectCard';

export default function ProjectList({ projects, resetSearch }) {
  if (projects.length === 0) {
    return (
      <div className="no-projects-wrapper" data-testid="no-projects">
        <div className="no-projects-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
        </div>
        <h3 className="no-projects-title">No projects match your search</h3>
        <p className="no-projects-text">Try adjusting your filters or search keywords to find what you are looking for.</p>
        <button onClick={resetSearch} className="btn-secondary" id="reset-search-btn">
          Clear Filters
        </button>
      </div>
    );
  }

  return (
    <section className="project-grid" id="projects-grid" aria-label="Portfolio Projects">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
