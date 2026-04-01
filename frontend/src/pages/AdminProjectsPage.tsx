import { useEffect, useState } from "react";
import type { Project } from "../types/Project";
import { deleteProject, fetchProjects } from "../api/ProjectsAPI";
import Pagination from "../components/Pagination";
import NewProjectForm from "../components/NewProjectForm";
import EditProjectForm from "../components/EditProjectForm";

const AdminProjectsPage = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [pageSize, setPageSize] = useState<number>(10);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

        useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await fetchProjects(pageSize, pageNumber, []);
                setProjects(data.projects);
                setTotalPages(Math.ceil(data.totalProjects / pageSize));
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setLoading(false);
            }
        };

        loadProjects();
    }, [pageSize, pageNumber]);

    const handleDelete = async (projectId: number) => {
        const confrimDelete = window.confirm("Are you sure you want to delete this project?");
        if (!confrimDelete) return;

        try {
            await deleteProject(projectId);
            setProjects(projects.filter((p) => p.projectId !== projectId));
        } catch (error) {
            alert('Failed to delete project. Please try again.');
        }
    };

    if (loading) return <p>Loading projects...</p>
    if (error) return <p className='text-red-500'>Error: {error}</p>

    return (
        <div>
            <h1>Admin - Projects</h1>

            {!showForm && (
                <button className="btn btn-success mb-3" onClick={() => setShowForm(true)}>Add Project</button>
            )}

            {showForm && (
                <NewProjectForm 
                    onSuccess={() => {setShowForm(false); fetchProjects(pageSize, pageNumber, []).then((data) => setProjects(data.projects));}}
                    onCancel={() => setShowForm(false)} />
            )}

            {editingProject && (
                <EditProjectForm
                    project={editingProject}
                    onSuccess={() => {setEditingProject(null); fetchProjects(pageSize, pageNumber, []).then((data) => setProjects(data.projects));}}
                    onCancel={() => setEditingProject(null)} />
            )}

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Regional Program</th>
                        <th>Impact</th>
                        <th>Phase</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        projects.map((project) => (
                            <tr key={project.projectId}>
                                <td>{project.projectId}</td>
                                <td>{project.projectName}</td>
                                <td>{project.projectType}</td>
                                <td>{project.projectRegionalProgram}</td>
                                <td>{project.projectImpact}</td>
                                <td>{project.projectPhase}</td>
                                <td>{project.projectFunctionalityStatus}</td>
                                <td>
                                    <button 
                                        className="btn btn-primary btn-sm w-100 mb-1" 
                                        onClick={() => setEditingProject(project)}>Edit
                                    </button>
                                    <button 
                                        className="btn btn-danger btn-sm w-100" 
                                        onClick={() => handleDelete(project.projectId)}>Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            <Pagination
                currentPage={pageNumber}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={setPageNumber}
                onPageSizeChange={(newSize) => {
                    setPageSize(newSize);
                    setPageNumber(1);
                }}
            />
        </div>
    );
};

export default AdminProjectsPage;