import React from 'react';
import { describe, test, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

describe('Portfolio App Showcase Tests', () => {
  beforeEach(() => {
    // Clear localStorage and mocks before each test to maintain state isolation
    localStorage.clear();
    vi.restoreAllMocks();
  });

  test('renders initial projects on landing page', () => {
    render(<App />);
    
    // Check if hero header titles are present
    expect(screen.getByText('Creative Developer & Designer')).toBeInTheDocument();
    
    // Check if initial project cards are rendered
    expect(screen.getByText('Brand Refresh')).toBeInTheDocument();
    expect(screen.getByText('E-Commerce Platform')).toBeInTheDocument();
    expect(screen.getByText('Minimalist Portfolio')).toBeInTheDocument();
  });

  test('persists projects to localStorage as JSON', async () => {
    render(<App />);
    
    // Initial load should save the initial projects in localStorage
    const saved = localStorage.getItem('portfolio_projects');
    expect(saved).not.toBeNull();
    
    const parsed = JSON.parse(saved);
    expect(parsed.length).toBe(3);
    expect(parsed[0].title).toBe('Brand Refresh');
  });

  test('filters projects dynamically by search input text', () => {
    render(<App />);
    
    const searchInput = screen.getByPlaceholderText(/Search projects by title/i);
    
    // Type "Refresh" - should only show "Brand Refresh"
    fireEvent.change(searchInput, { target: { value: 'Refresh' } });
    
    expect(screen.getByText('Brand Refresh')).toBeInTheDocument();
    expect(screen.queryByText('E-Commerce Platform')).not.toBeInTheDocument();
    expect(screen.queryByText('Minimalist Portfolio')).not.toBeInTheDocument();
    
    // Clear search using the clear button
    const clearBtn = screen.getByRole('button', { name: /clear search/i });
    fireEvent.click(clearBtn);
    
    // All projects should be visible again
    expect(screen.getByText('Brand Refresh')).toBeInTheDocument();
    expect(screen.getByText('E-Commerce Platform')).toBeInTheDocument();
    expect(screen.getByText('Minimalist Portfolio')).toBeInTheDocument();
  });

  test('filters projects dynamically by category selection button', () => {
    render(<App />);
    
    // Click on the Development category pill
    const devBtn = screen.getByRole('button', { name: /^Development$/i });
    fireEvent.click(devBtn);
    
    // Should show Development project only
    expect(screen.getByText('E-Commerce Platform')).toBeInTheDocument();
    expect(screen.queryByText('Brand Refresh')).not.toBeInTheDocument();
    expect(screen.queryByText('Minimalist Portfolio')).not.toBeInTheDocument();
    
    // Click on All to reset category filter
    const allBtn = screen.getByRole('button', { name: /^All$/i });
    fireEvent.click(allBtn);
    
    // All projects should be visible again
    expect(screen.getByText('Brand Refresh')).toBeInTheDocument();
    expect(screen.getByText('E-Commerce Platform')).toBeInTheDocument();
  });

  test('adds a new project through the form, clears the form, updates list, and persists to JSON storage', async () => {
    render(<App />);
    
    // Get form inputs
    const titleInput = screen.getByLabelText(/Project Title/i);
    const categorySelect = screen.getByLabelText(/Category/i);
    const descriptionTextarea = screen.getByLabelText(/Description/i);
    const submitBtn = screen.getByRole('button', { name: /Add Project to Showcase/i });
    
    // Fill out the form
    fireEvent.change(titleInput, { target: { value: 'AI Chatbot Assistant' } });
    fireEvent.change(categorySelect, { target: { value: 'Development' } });
    fireEvent.change(descriptionTextarea, { target: { value: 'A premium smart assistant project using Google Gemini APIs.' } });
    
    // Submit form
    fireEvent.click(submitBtn);
    
    // Check that success message appears
    expect(await screen.findByTestId('success-message')).toBeInTheDocument();
    expect(screen.getByText('Project added successfully!')).toBeInTheDocument();
    
    // Check that new project is rendered in the showcase grid
    expect(screen.getByText('AI Chatbot Assistant')).toBeInTheDocument();
    
    // Verify form fields were cleared
    expect(titleInput.value).toBe('');
    expect(categorySelect.value).toBe('');
    expect(descriptionTextarea.value).toBe('');

    // Check that localStorage has been updated with the 4th project
    const saved = JSON.parse(localStorage.getItem('portfolio_projects'));
    expect(saved.length).toBe(4);
    expect(saved.some(p => p.title === 'AI Chatbot Assistant')).toBe(true);
  });

  test('renders custom category if "Other" is selected in form', () => {
    render(<App />);
    
    const categorySelect = screen.getByLabelText(/Category/i);
    fireEvent.change(categorySelect, { target: { value: 'Other' } });
    
    // Verify that the custom category input field is revealed
    const customCatInput = screen.getByLabelText(/Custom Category Name/i);
    expect(customCatInput).toBeInTheDocument();
    
    // Fill custom category
    fireEvent.change(customCatInput, { target: { value: 'Web3' } });
    
    // Fill other fields
    fireEvent.change(screen.getByLabelText(/Project Title/i), { target: { value: 'Decentralized Exchange' } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'A smart contract token swapping portal.' } });
    
    // Submit
    fireEvent.click(screen.getByRole('button', { name: /Add Project to Showcase/i }));
    
    // Should show project card with "Web3" badge
    expect(screen.getByText('Decentralized Exchange')).toBeInTheDocument();
    expect(screen.getAllByText('Web3').length).toBeGreaterThan(0);
  });

  test('handles form validation errors for missing fields', () => {
    render(<App />);
    
    const submitBtn = screen.getByRole('button', { name: /Add Project to Showcase/i });
    
    // Submit form without filling anything
    fireEvent.click(submitBtn);
    
    // Expect validation errors
    expect(screen.getByText('Project title is required.')).toBeInTheDocument();
    expect(screen.getByText('Project description is required.')).toBeInTheDocument();
    expect(screen.getByText('Please select or enter a category.')).toBeInTheDocument();
    
    // Confirm no new project got added
    expect(screen.queryByTestId('success-message')).not.toBeInTheDocument();
  });

  test('exports projects as a JSON file when export button is clicked', () => {
    const anchor = document.createElement('a');
    const clickSpy = vi.spyOn(anchor, 'click');
    const originalCreate = document.createElement;
    const createElementSpy = vi.spyOn(document, 'createElement').mockImplementation(function(tagName) {
      if (tagName === 'a') return anchor;
      return originalCreate.call(document, tagName);
    });

    render(<App />);
    
    const exportBtn = screen.getByRole('button', { name: /Export JSON/i });
    fireEvent.click(exportBtn);

    expect(createElementSpy).toHaveBeenCalledWith('a');
    expect(anchor.getAttribute('download')).toBe('portfolio-projects.json');
    expect(clickSpy).toHaveBeenCalled();
  });

  test('imports projects from a JSON file and appends them to current projects', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    render(<App />);
    
    const fileInput = document.getElementById('import-json-input');
    const mockFileContent = JSON.stringify([
      {
        id: 99,
        title: 'JSON Imported App',
        description: 'Project parsed from a custom uploaded JSON file.',
        category: 'Development'
      }
    ]);
    
    const file = new File([mockFileContent], 'test.json', { type: 'application/json' });
    
    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Successfully imported 1 projects!');
    });
    
    expect(screen.getByText('JSON Imported App')).toBeInTheDocument();
    expect(screen.getByText('Project parsed from a custom uploaded JSON file.')).toBeInTheDocument();
  });
});
