'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CvData, EditorMode, Theme, Experience } from '../(lib)/types';
import { v4 as uuidv4 } from 'uuid';
import { arrayMove } from '@dnd-kit/sortable';

// 1. Initial State with Dummy Data
const initialCvData: CvData = {
  personalInfo: {
    name: 'Jane Doe',
    title: 'Senior Software Engineer',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    portfolio: 'janedoe.dev',
    linkedin: 'linkedin.com/in/janedoe',
    github: 'github.com/janedoe',
  },
  summary: 'Innovative and deadline-driven Software Engineer with 10+ years of experience designing and developing user-centered digital products from initial concept to final, polished deliverable.',
  experience: [
    {
      id: uuidv4(),
      jobTitle: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      location: 'San Francisco, CA',
      startDate: '2018-09-01',
      endDate: '',
      isCurrent: true,
      description: [
        'Lead the development of a new microservices-based architecture, improving scalability by 300%.',
        'Mentor junior engineers, fostering a culture of technical excellence and continuous learning.',
        'Collaborate with product managers to define feature specifications and project timelines.',
      ],
    },
    {
      id: uuidv4(),
      jobTitle: 'Software Engineer',
      company: 'Innovate Co.',
      location: 'Palo Alto, CA',
      startDate: '2015-06-01',
      endDate: '2018-08-31',
      isCurrent: false,
      description: [
        'Developed and maintained front-end features for a high-traffic e-commerce platform using React and Redux.',
        'Wrote unit and integration tests, increasing code coverage from 60% to 95%.',
      ],
    },
  ],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  links: [],
  hobbies: '',
};

// 2. Context Shape
interface CvContextType {
  cvData: CvData;
  updateCvData: (newData: Partial<CvData>) => void;
  editorMode: EditorMode;
  setEditorMode: (mode: EditorMode) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  addExperience: () => void;
  updateExperience: (id: string, updatedItem: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (oldIndex: number, newIndex: number) => void;
}

// 3. Create Context
const CvContext = createContext<CvContextType | undefined>(undefined);

// 4. Provider Component
export const CvProvider = ({ children }: { children: ReactNode }) => {
  const [cvData, setCvData] = useState<CvData>(initialCvData);
  const [editorMode, setEditorMode] = useState<EditorMode>('casual');
  const [theme, setTheme] = useState<Theme>('neutral');

  const updateCvData = (newData: Partial<CvData>) => {
    setCvData((prev) => ({ ...prev, ...newData }));
  };

  const addExperience = () => {
    const newExperience: Experience = {
      id: uuidv4(),
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: [],
    };
    setCvData(prev => ({...prev, experience: [...prev.experience, newExperience]}));
  };

  const updateExperience = (id: string, updatedItem: Partial<Experience>) => {
    setCvData(prev => ({
        ...prev,
        experience: prev.experience.map(item => item.id === id ? {...item, ...updatedItem} : item)
    }));
  };

  const removeExperience = (id: string) => {
    setCvData(prev => ({
        ...prev,
        experience: prev.experience.filter(item => item.id !== id)
    }));
  };

  const reorderExperience = (oldIndex: number, newIndex: number) => {
    setCvData(prev => ({
      ...prev,
      experience: arrayMove(prev.experience, oldIndex, newIndex)
    }));
  };

  const value = {
    cvData,
    updateCvData,
    editorMode,
    setEditorMode,
    theme,
    setTheme,
    addExperience,
    updateExperience,
    removeExperience,
    reorderExperience,
  };

  return <CvContext.Provider value={value}>{children}</CvContext.Provider>;
};

// 5. Custom Hook
export const useCv = () => {
  const context = useContext(CvContext);
  if (context === undefined) {
    throw new Error('useCv must be used within a CvProvider');
  }
  return context;
};
