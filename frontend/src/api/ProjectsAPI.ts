import type { Project } from "../types/Project";

interface FetchProjectsResponse {
    projects: Project[];
    totalProjects: number;
}

const API_URL = 'https://cameron-waterproject-backend-btd4gecnawa7frez.australiaeast-01.azurewebsites.net/api/Water';

export const fetchProjects = async (
    pageSize: number,
    pageNumber: number,
    selectedCategories: string[]
): Promise<FetchProjectsResponse> => {
    try{
        const categoryParameters = selectedCategories.map((category) => `projectTypes=${encodeURIComponent(category)}`).join("&");

        const response = await fetch(`${API_URL}/allprojects?pageSize=${pageSize}&pageNumber=${pageNumber}${selectedCategories.length ? `&${categoryParameters}` : ''}`);
    
    if (!response.ok) {
        throw new Error('Failed to fetch projects');
    }
        
        return await response.json();
    } catch (error) {
        console.error("Error fetching projects:", error);
        throw error;
    }
};

export const AddProject = async (newProject: Project): Promise<Project> => {
    try {
        const response = await fetch(`${API_URL}/AddProject`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProject)
            });

            if (!response.ok) {
                throw new Error("Failed to add project");
            }

            return await response.json();
        } catch (error) {
            console.error('Error adding project', error);
            throw error;
        }
    };

export const UpdateProject = async (projectId: number, updatedProject: Project): Promise<Project> => {
    try {
        const response = await fetch(`${API_URL}/UpdateProject/${projectId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProject)
        });

        if (!response.ok) {
            throw new Error("Failed to update project");
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating project', error);
        throw error;
    }
};

export const deleteProject = async (projectId: number): Promise<void> => {
    try {
        const response = await fetch(`${API_URL}/DeleteProject/${projectId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error("Failed to delete project");
        }
        
    } catch (error) {
        console.error('Error deleting project', error);
        throw error;

    }
};
