import React from 'react';
import { Project } from '../types/project';
import { format } from 'date-fns';
import '../styles/rdr-theme.css';

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
  onDelete?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="rdr-card project-card">
      <div className="rdr-card-header">
        {project.imageUrl && (
          <div className="rdr-card-image">
            <img src={project.imageUrl} alt={project.title} />
          </div>
        )}
        
        <div className="rdr-card-content">
          <div className="rdr-card-title-row">
            <h3 className="rdr-card-title rdr-title">{project.title}</h3>
            <div className="rdr-card-actions">
              {onEdit && (
                <button 
                  className="rdr-action-button rdr-edit-button"
                  onClick={() => onEdit(project)}
                  aria-label="编辑项目"
                >
                  <svg className="rdr-action-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              )}
              {onDelete && (
                <button 
                  className="rdr-action-button rdr-delete-button"
                  onClick={() => onDelete(project.id)}
                  aria-label="删除项目"
                >
                  <svg className="rdr-action-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          
          <div className="rdr-card-meta">
            <span className="rdr-meta-item">
              <svg className="rdr-meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(project.startDate)} - {formatDate(project.endDate)}
            </span>
            <span className="rdr-meta-item">
              <svg className="rdr-meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {project.role}
            </span>
          </div>
          
          <p className="rdr-card-description">{project.description}</p>
          
          {project.responsibilities.length > 0 && (
            <div className="rdr-card-section">
              <h4 className="rdr-section-title rdr-subtitle">职责描述</h4>
              <ul className="rdr-responsibilities-list">
                {project.responsibilities.map((responsibility, index) => (
                  <li key={index} className="rdr-responsibility-item">
                    {responsibility}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {project.technologies.length > 0 && (
            <div className="rdr-card-section">
              <h4 className="rdr-section-title rdr-subtitle">技术栈</h4>
              <div className="rdr-technologies-list">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="rdr-technology-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;