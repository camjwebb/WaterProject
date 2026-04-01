import { useState } from "react";
import type { Project } from "../types/Project"
import { AddProject } from "../api/ProjectsAPI";

interface NewProjectFormProps {
    onSuccess: () => void;
    onCancel: () => void;
}

const NewProjectForm = ({ onSuccess, onCancel }: NewProjectFormProps) => {
    const [formData, setFormData] = useState<Project>({
        projectId: 0,
        projectName: '',
        projectType: '',
        projectRegionalProgram: '',
        projectImpact: 0,
        projectPhase: '',
        projectFunctionalityStatus: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await AddProject(formData);
        onSuccess();
    };


    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New Project</h2>
            <label>Project Name:<input name="projectName" type="text" value={formData.projectName} onChange={handleChange}/></label>
            <label>Project Type:<input name="projectType" type="text" value={formData.projectType} onChange={handleChange}/></label>
            <label>Regional Program:<input name="projectRegionalProgram" type="text" value={formData.projectRegionalProgram} onChange={handleChange}/></label>
            <label>Impact:<input name="projectImpact" type="number" value={formData.projectImpact} onChange={handleChange}/></label>
            <label>Project Phase:<input name="projectPhase" type="text" value={formData.projectPhase} onChange={handleChange}/></label>
            <label>Project Functionality Status:<input name="projectFunctionalityStatus" type="text" value={formData.projectFunctionalityStatus} onChange={handleChange}/></label>
            <button type="submit">Add Project</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    )
};


export default NewProjectForm;