export interface Project {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  role: string;
  responsibilities: string[];
  technologies: string[];
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectFormData {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  role: string;
  responsibilities: string;
  technologies: string;
  image?: File;
  imageUrl?: string;
}