import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [projects, setProjects] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [templateId, setTemplateId] = useState("minimal");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    githubLink: "",
    liveLink: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("https://codefolio-backend-production.up.railway.app/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
  setUser(data);
  setTemplateId(data.templateId || "minimal"); // ✅ important
});

    fetch("https://codefolio-backend-production.up.railway.app/api/projects", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await fetch(
      "https://codefolio-backend-production.up.railway.app/api/projects",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      }
    );

    const newProject = await res.json();
    setProjects([...projects, newProject]);

    setFormData({
      title: "",
      description: "",
      githubLink: "",
      liveLink: "",
    });
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");

    await fetch(
      `https://codefolio-backend-production.up.railway.app/api/projects/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setProjects(projects.filter((proj) => proj._id !== id));
  };
  const handleTemplateSave = async () => {
  const token = localStorage.getItem("token");

  await fetch("https://codefolio-backend-production.up.railway.app/api/auth/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        templateId,
      }),
    }
  );


  alert("Template updated!");
};

  return (

    <div
      className={`min-h-screen p-6 transition-all ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-blue-50 to-indigo-100 text-black"
      }`}
    >
      {/* Navbar */}
      <div
        className={`flex justify-between items-center p-4 rounded-xl shadow mb-8 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h1 className="text-2xl font-bold text-blue-600">CodeFolio</h1>

        <div className="flex gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 bg-gray-200 text-black rounded"
          >
            {darkMode ? "☀" : "🌙"}
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Profile Section */}
      <div
        className={`p-6 rounded-xl shadow mb-10 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h2 className="text-2xl font-bold mb-2">Welcome, {user.name}</h2>
        <p>@{user.username}</p>
        <p className="mt-2">{user.bio || "No bio added yet"}</p>


<div style={{ marginTop: "15px" }}>
  <label className="font-semibold">
  Select Template (Professional Template Library)
</label>
<p style={{ fontSize: "13px", marginTop: "4px" }}>
  Choose from professionally designed templates.
</p>
  <br />

  <select
    value={templateId}
    onChange={(e) => setTemplateId(e.target.value)}
    className="mt-2 p-2 border rounded text-black"
  >
    <option value="minimal">Minimal</option>
    <option value="modern">Modern</option>
  </select>

  <button
    onClick={handleTemplateSave}
    className="ml-3 px-4 py-2 bg-green-600 text-white rounded"
  >
    Save
  </button>
{/* Create Portfolio Button */}
{user.username && (
  <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
    
    <a
      href={`/profile/${user.username}`}
      target="_blank"
      rel="noreferrer"
    >
      <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Create / View Portfolio
      </button>
    </a>

    <button
      onClick={() => {
        navigator.clipboard.writeText(
          `${window.location.origin}/profile/${user.username}`
        );
        alert("Link copied!");
      }}
      className="px-4 py-2 bg-gray-600 text-white rounded"
    >
      Copy Link
    </button>

  </div>
)}
</div>
      </div>

      {/* My Projects */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold mb-4">
  Easy Project Integration
</h3>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div
              key={proj._id}
              className={`p-6 rounded-xl shadow ${
                darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
              }`}
            >
              <h4 className="text-lg font-bold">{proj.title}</h4>
              <p className="my-2">{proj.description}</p>

              <div className="flex gap-4 mt-4">
                <a
                  href={proj.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500"
                >
                  GitHub
                </a>

                {proj.liveLink && (
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-500"
                  >
                    Live
                  </a>
                )}

                <button
                  onClick={() => handleDelete(proj._id)}
                  className="text-red-500 ml-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Project */}
      <div
        className={`p-6 rounded-xl shadow mb-10 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h3 className="text-xl font-semibold mb-4">Add New Project</h3>

        <form onSubmit={handleAddProject} className="grid gap-4">
       
          <input
            type="text"
            name="title"
            placeholder="Project Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="p-2 rounded border text-black"
          />

          <textarea
            name="description"
            placeholder="Project Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="p-2 rounded border text-black"
          />

          <input
            type="text"
            name="githubLink"
            placeholder="GitHub Link"
            value={formData.githubLink}
            onChange={handleChange}
            className="p-2 rounded border text-black"
          />

          <input
            type="text"
            name="liveLink"
            placeholder="Live Demo Link (optional)"
            value={formData.liveLink}
            onChange={handleChange}
            className="p-2 rounded border text-black"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Add Project
          </button>
        </form>
      </div>
    </div>
  );
}

export default Dashboard;

