import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import './index.css';

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Brand Refresh',
    description: 'A complete visual identity redesign and brand strategy guidelines overhaul for a modern creative agency.',
    category: 'Branding',
    image: ''
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'A highly responsive, lightning-fast storefront featuring interactive cart system and custom theme selections.',
    category: 'Development',
    image: ''
  },
  {
    id: 3,
    title: 'Minimalist Portfolio',
    description: 'A sleek, accessibility-focused personal website designed with premium animations and full keyboard control.',
    category: 'Design',
    image: ''
  }
];

export default function App() {
  // Initialize state from localStorage, falling back to INITIAL_PROJECTS
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('portfolio_projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse portfolio projects from JSON storage:', e);
      }
    }
    return INITIAL_PROJECTS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [theme, setTheme] = useState('dark');

  // Sync projects state to localStorage as a JSON string
  useEffect(() => {
    localStorage.setItem('portfolio_projects', JSON.stringify(projects));
  }, [projects]);

  // Sync theme class to document body
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('theme-dark');
      root.classList.remove('theme-light');
    } else {
      root.classList.add('theme-light');
      root.classList.remove('theme-dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAddProject = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
  };

  const handleResetSearch = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  // Export projects array as a downloadable JSON file
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(projects, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'portfolio-projects.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import projects from an uploaded JSON file
  const handleImportJSON = (e) => {
    const fileReader = new FileReader();
    const file = e.target.files[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        if (Array.isArray(importedData)) {
          // Validate required fields for each project
          const validProjects = importedData.filter(p => p.title && p.description && p.category);
          if (validProjects.length > 0) {
            setProjects((prev) => {
              const prevIds = new Set(prev.map(p => p.id));
              // Ensure imported project IDs are unique to prevent React rendering issues
              const finalizedNewProjects = validProjects.map(p => {
                if (prevIds.has(p.id) || !p.id) {
                  return { ...p, id: Date.now() + Math.random() };
                }
                return p;
              });
              return [...prev, ...finalizedNewProjects];
            });
            alert(`Successfully imported ${validProjects.length} projects!`);
          } else {
            alert('No valid projects found in the JSON file. Ensure they have title, description, and category.');
          }
        } else {
          alert('Invalid JSON structure. The file must contain a JSON array of projects.');
        }
      } catch (error) {
        console.error(error);
        alert('Failed to parse JSON file. Ensure it is a valid JSON document.');
      }
    };
    fileReader.readAsText(file);
    e.target.value = ''; // Reset input selection
  };

  // Dynamically compute list of unique categories from all projects
  const categories = [...new Set(projects.map((p) => p.category))];

  // Filtering Logic
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(searchLower) ||
      project.description.toLowerCase().includes(searchLower) ||
      project.category.toLowerCase().includes(searchLower);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`app-wrapper ${theme === 'dark' ? 'bg-dark' : 'bg-light'}`}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <div className="hero-banner">
        <h2 className="hero-title">Creative Developer &amp; Designer</h2>
        <p className="hero-subtitle">
          Showcasing a curated collection of digital experiences, interactive interfaces, and modern full-stack projects. Feel free to explore, filter by category, or dynamically add new work to the grid below.
        </p>
        <div className="hero-actions">
          <a href="#projects-section" className="btn-primary">Explore Work</a>
          <a href="#add-project-section" className="btn-secondary">Add Project</a>
        </div>
      </div>
      
      <main className="main-content">
        <section className="portfolio-section" id="projects-section">
          <div className="section-header-row">
            <div className="section-header">
              <h2 className="section-title">Projects Showcase</h2>
              <p className="section-subtitle">Browse through the creative designs, web apps, and development works.</p>
            </div>
            
            <div className="data-actions">
              <button 
                onClick={handleExportJSON} 
                className="btn-secondary data-btn" 
                id="export-json-btn"
                title="Download all projects as JSON"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="btn-icon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Export JSON
              </button>
              
              <label 
                htmlFor="import-json-input" 
                className="btn-secondary data-btn cursor-pointer" 
                id="import-json-label"
                title="Upload projects from JSON file"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="btn-icon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
                Import JSON
              </label>
              <input
                type="file"
                id="import-json-input"
                accept=".json"
                onChange={handleImportJSON}
                style={{ display: 'none' }}
              />
            </div>
          </div>
          
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
          />
          
          <ProjectList
            projects={filteredProjects}
            resetSearch={handleResetSearch}
          />
        </section>

        <section className="form-section">
          <ProjectForm
            onAddProject={handleAddProject}
            categories={['Branding', 'Development', 'Design']}
          />
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} DevShowcase. Built with React &amp; Vanilla CSS.</p>
          <div className="footer-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
