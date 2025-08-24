const API_URL = "http://localhost:5000/api/projects"; // Change this if needed

export async function fetchProjects() {
    const response = await fetch(API_URL);
    return response.json();
}

export async function addProject(newProject) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
    });
    return response.json();
}

export async function updateProject(id, updatedProject) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProject),
    });
    return response.json();
}

export async function deleteProject(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
    return response.json();
}
