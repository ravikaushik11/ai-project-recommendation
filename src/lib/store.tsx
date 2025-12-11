import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Project {
    id: string;
    title: string;
    description: string;
    requiredSkills: string[];
}

export interface Employee {
    id: string;
    name: string;
    skills: string[];
    bio: string;
}

interface AppContextType {
    projects: Project[];
    addProject: (project: Project) => void;
    employees: Employee[]; // Mock employees
    currentUser: { role: 'manager' | 'employee', id: string } | null;
    setCurrentUser: (user: { role: 'manager' | 'employee', id: string } | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Generate some mock employees
const MOCK_EMPLOYEES: Employee[] = [
    { id: 'e1', name: 'Alice Dev', skills: ['React', 'TypeScript', 'Node.js'], bio: 'Senior Frontend Engineer' },
    { id: 'e2', name: 'Bob Design', skills: ['Figma', 'CSS', 'UI/UX'], bio: 'Product Designer' },
    { id: 'e3', name: 'Charlie Backend', skills: ['Python', 'Django', 'SQL'], bio: 'Backend Developer' },
];

export function AppProvider({ children }: { children: ReactNode }) {
    const [projects, setProjects] = useState<Project[]>([
        { id: 'p1', title: 'E-commerce Platform', description: 'Building a new shop.', requiredSkills: ['React', 'Node.js'] }
    ]);
    const [employees] = useState<Employee[]>(MOCK_EMPLOYEES);
    const [currentUser, setCurrentUser] = useState<{ role: 'manager' | 'employee', id: string } | null>({ role: 'manager', id: 'm1' });

    const addProject = (project: Project) => {
        setProjects([...projects, project]);
    };

    return (
        <AppContext.Provider value={{ projects, addProject, employees, currentUser, setCurrentUser }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
