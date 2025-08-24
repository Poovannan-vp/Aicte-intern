import { useState, useEffect } from "react";
import axios from "axios";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/projects")
      .then(response => setProjects(response.data))
      .catch(error => console.error("Error fetching projects:", error));
  }, []);

  return (
    <div>
      <h2>All Projects</h2>
      <ul>
        {projects.map(project => (
          <li key={project._id}>
            <strong>{project.name}</strong> - {project.description} ({project.status})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Projects;
