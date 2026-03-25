import { useEffect, useState } from 'react';
import type { Project } from '../types/Project';
import '../App.css'
import { useNavigate } from 'react-router-dom';

function ProjectList({selectedCategories} : {selectedCategories: string[]}) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [pageSize, setPageSize] = useState<number>(10);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalItems, setTotalItems] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProjects = async () => {
            const categoryParameters = selectedCategories.map((category) => `projectTypes=${encodeURIComponent(category)}`).join("&");

            const response = await fetch(`https://localhost:5000/api/water/allprojects?pageSize=${pageSize}&pageNumber=${pageNumber}${selectedCategories.length ? `&${categoryParameters}` : ''}`);
            const data = await response.json();
            setProjects(data.projects);
            setTotalItems(data.totalProjects);
            setTotalPages(Math.ceil(totalItems / pageSize))
        };
        fetchProjects();

    }, [pageSize, pageNumber, totalItems, selectedCategories]);

    return (
        <>
            {projects.map((project) => 
                <div id="projectCard" className="card" key={project.projectId}>
                    <h3 className="card-title">{project.projectName}</h3>
                    <div className="card-body">
                        <ul className="list-unstyled">
                            <li><strong>Project Type:</strong> {project.projectType}</li>
                            <li><strong>Regional Program:</strong> {project.projectRegionalProgram}</li>
                            <li><strong>Impact:</strong> {project.projectImpact} Individuals Served</li>
                            <li><strong>Project Phase:</strong> {project.projectPhase}</li>
                            <li><strong>Project Status:</strong> {project.projectFunctionalityStatus}</li>
                        </ul>

                        <button className='btn btn-success' onClick={() => navigate(`/donate/${project.projectName}/${project.projectId}`)}>Donate</button>
                    </div>
                </div>
            )}
            
            <div className="pagination">
                <button disabled={pageNumber === 1} onClick={() => setPageNumber(pageNumber - 1)}>Previous</button>

                {
                    [...Array(totalPages)].map((_, i) => (
                        <button key={i + 1} onClick={() => setPageNumber(i + 1)} disabled={pageNumber === (i + 1)}>
                            {i + 1}
                        </button>
                    ))
                }

                <button disabled={pageNumber === totalPages} onClick={() => setPageNumber(pageNumber + 1)}>Next</button>

                <br />
                <label>
                    Results per page:
                </label>
                <select value={pageSize} onChange={
                    (p) => {
                        setPageSize(Number(p.target.value));
                        setPageNumber(1);
                    }
                }>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                </select>
            </div>
            <br />
            <br />
            <br />
        </>
    );
}

export default ProjectList;