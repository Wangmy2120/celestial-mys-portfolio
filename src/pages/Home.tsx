import React, { useState } from 'react';
import { useProjects } from '../contexts/ProjectContext';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';
import { Project, ProjectFormData } from '../types/project';
import '../styles/rdr-theme.css';

const Home: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = useProjects();
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleAddProject = async (formData: ProjectFormData) => {
    await addProject(formData);
    setShowForm(false);
  };

  const handleEditProject = async (formData: ProjectFormData) => {
    if (editingProject) {
      await updateProject(editingProject.id, {
        ...formData,
        responsibilities: formData.responsibilities.split('\n').filter(r => r.trim()),
        technologies: formData.technologies.split(',').map(t => t.trim()).filter(t => t),
      });
      setEditingProject(null);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm('确定要删除这个项目吗？')) {
      await deleteProject(id);
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <div className="rdr-home-container">
      <header className="rdr-header rdr-card">
        <div className="rdr-header-content">
          <h1 className="rdr-title rdr-main-title">Celestial-Mys的项目集</h1>
          <p className="rdr-subtitle">
            记录你在数字边疆的旅程
          </p>
        </div>
        
        <div className="rdr-header-actions">
          {!showForm && (
            <button 
              className="rdr-button rdr-add-button"
              onClick={() => setShowForm(true)}
            >
              <svg className="rdr-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              新增项目
            </button>
          )}
        </div>
      </header>

      <main className="rdr-main-content">
        {showForm ? (
          <div className="rdr-form-container rdr-card">
            <div className="rdr-form-header">
              <h2 className="rdr-form-main-title rdr-title">
                {editingProject ? '编辑项目' : '新增项目'}
              </h2>
              <button 
                className="rdr-cancel-button"
                onClick={handleCancelForm}
              >
                取消
              </button>
            </div>
            
            <ProjectForm
              onSubmit={editingProject ? handleEditProject : handleAddProject}
              initialData={editingProject ? {
                title: editingProject.title,
                description: editingProject.description,
                startDate: editingProject.startDate,
                endDate: editingProject.endDate,
                role: editingProject.role,
                responsibilities: editingProject.responsibilities.join('\n'),
                technologies: editingProject.technologies.join(', '),
                imageUrl: editingProject.imageUrl,
              } : undefined}
              submitText={editingProject ? '更新项目' : '添加项目'}
            />
          </div>
        ) : (
          <>
            <div className="rdr-stats-bar">
              <div className="rdr-stat-item rdr-card">
                <span className="rdr-stat-number">{projects.length}</span>
                <span className="rdr-stat-label">项目总数</span>
              </div>
              <div className="rdr-stat-item rdr-card">
                <span className="rdr-stat-number">
                  {projects.filter(p => new Date(p.endDate) > new Date()).length}
                </span>
                <span className="rdr-stat-label">进行中</span>
              </div>
              <div className="rdr-stat-item rdr-card">
                <span className="rdr-stat-number">
                  {new Set(projects.flatMap(p => p.technologies)).size}
                </span>
                <span className="rdr-stat-label">技术栈</span>
              </div>
            </div>

            {projects.length === 0 ? (
              <div className="rdr-empty-state rdr-card">
                <svg className="rdr-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="rdr-empty-title">暂无项目</h3>
                <p className="rdr-empty-description">
                  开始添加你的第一个项目，展示你的工作
                </p>
                <button 
                  className="rdr-button rdr-empty-button"
                  onClick={() => setShowForm(true)}
                >
                  创建第一个项目
                </button>
              </div>
            ) : (
              <div className="rdr-projects-grid">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="rdr-footer">
        <p className="rdr-footer-text">
          你的项目已自动保存至浏览器本地存储
        </p>
        <p className="rdr-footer-note">
          一路平安，伙计
        </p>
      </footer>
    </div>
  );
};

export default Home;