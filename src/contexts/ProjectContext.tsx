import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Project, ProjectFormData } from '../types/project';
import { DEFAULT_RDR_PROJECTS } from '../assets/rdr-images';

interface ProjectContextType {
  projects: Project[];
  addProject: (formData: ProjectFormData) => Promise<void>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  getProject: (id: string) => Project | undefined;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio-projects');
    if (saved) {
      return JSON.parse(saved);
    } else {
      // 如果没有保存的数据，使用默认的RDR项目
      return DEFAULT_RDR_PROJECTS;
    }
  });

  // 初始化时保存默认项目到本地存储
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-projects');
    if (!saved) {
      saveToLocalStorage(DEFAULT_RDR_PROJECTS);
    }
  }, []);

  const saveToLocalStorage = (projects: Project[]) => {
    localStorage.setItem('portfolio-projects', JSON.stringify(projects));
  };

  const processImage = async (file?: File): Promise<string | undefined> => {
    if (!file) return undefined;
    
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  };

  const addProject = async (formData: ProjectFormData) => {
    const imageUrl = await processImage(formData.image);
    
    const newProject: Project = {
      id: uuidv4(),
      title: formData.title,
      description: formData.description,
      startDate: formData.startDate,
      endDate: formData.endDate,
      role: formData.role,
      responsibilities: formData.responsibilities.split('\n').filter(r => r.trim()),
      technologies: formData.technologies.split(',').map(t => t.trim()).filter(t => t),
      imageUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    saveToLocalStorage(updatedProjects);
  };

  const updateProject = async (id: string, updates: Partial<Project>) => {
    const updatedProjects = projects.map(project => 
      project.id === id 
        ? { ...project, ...updates, updatedAt: new Date() }
        : project
    );
    setProjects(updatedProjects);
    saveToLocalStorage(updatedProjects);
  };

  const deleteProject = async (id: string) => {
    const updatedProjects = projects.filter(project => project.id !== id);
    setProjects(updatedProjects);
    saveToLocalStorage(updatedProjects);
  };

  const getProject = (id: string) => {
    return projects.find(project => project.id === id);
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject, deleteProject, getProject }}>
      {children}
    </ProjectContext.Provider>
  );
};