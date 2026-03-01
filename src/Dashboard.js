import React, { useEffect, useState } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    githubLink: "",
    liveLink: "",
  });

  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    githubLink: "",
    liveLink: "",
  });

  // 🌙 Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // 🔐 Fetch user + projects
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    const fetchData = async () => {
      try {
        const userRes = await fetch("https://codefolio-backend-production.up.railway.app/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (userRes.status === 401) {
          throw new Error("Unauthorized");
        }

        const userData = await userRes.json();
        setUser(userData);

        const projRes = await fetch("https://codefolio-backend-production.up.railway.app/api/projects", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const projData = await projRes.json();
        setProjects(projData);
      } catch (err) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await fetch("https://codefolio-backend-production.up.railway.app/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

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

    await fetch(`https://codefolio-backend-production.up.railway.app/api/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setProjects(projects.filter((proj) => proj._id !== id));
  };

  if (!user) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-all">

      {/* Navbar */}
      <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-xl shadow mb-8">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          CodeFolio
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 dark:text-white rounded"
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

      {/* Profile */}
      <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold mb-2">Welcome, {user.name}</h2>
        <p>@{user.username}</p>
        <p className="mt-2">{user.bio || "No bio added yet"}</p>
      </div>

      {/* Add Project */}
      <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow mb-10">
        <h3 className="text-xl font-semibold mb-4">Add New Project</h3>

        <form onSubmit={handleAddProject} className="grid gap-4 text-black">
          <input
            type="text"
            name="title"
            placeholder="Project Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="p-2 rounded border"
          />

          <textarea
            name="description"
            placeholder="Project Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="p-2 rounded border"
          />

          <input
            type="text"
            name="githubLink"
            placeholder="GitHub Link"
            value={formData.githubLink}
            onChange={handleChange}
            className="p-2 rounded border"
          />

          <input
            type="text"
            name="liveLink"
            placeholder="Live Demo Link (optional)"
            value={formData.liveLink}
            onChange={handleChange}
            className="p-2 rounded border"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Add Project
          </button>
        </form>
      </div>

      {/* Projects */}
      <div>
        <h3 className="text-xl font-semibold mb-4 dark:text-white">
          My Projects
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div
              key={proj._id}
              className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow"
            >
              {editingProjectId === proj._id ? (
                <>
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                    className="p-2 border rounded w-full mb-2 text-black"
                  />

                  <textarea
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                    className="p-2 border rounded w-full mb-2 text-black"
                  />

                  <input
                    type="text"
                    value={editData.githubLink}
                    onChange={(e) =>
                      setEditData({ ...editData, githubLink: e.target.value })
                    }
                    className="p-2 border rounded w-full mb-2 text-black"
                  />

                  <input
                    type="text"
                    value={editData.liveLink}
                    onChange={(e) =>
                      setEditData({ ...editData, liveLink: e.target.value })
                    }
                    className="p-2 border rounded w-full mb-2 text-black"
                  />

                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={async () => {
                        const token = localStorage.getItem("token");

                        const res = await fetch(
                          `https://codefolio-backend-production.up.railway.app/api/projects/${proj._id}`,
                          {
                            method: "PUT",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify(editData),
                          }
                        );

                        const updated = await res.json();

                        setProjects(
                          projects.map((p) =>
                            p._id === proj._id ? updated : p
                          )
                        );

                        setEditingProjectId(null);
                      }}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Save
                    </button>

                    <button
                      onClick={() => setEditingProjectId(null)}
                      className="bg-gray-400 text-white px-3 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h4 className="text-lg font-bold">{proj.title}</h4>
                  <p className="my-2">{proj.description}</p>

                  <div className="flex gap-4 mt-4">
                    <a
                      href={proj.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600"
                    >
                      GitHub
                    </a>

                    {proj.liveLink && (
                      <a
                        href={proj.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-600"
                      >
                        Live
                      </a>
                    )}

                    <button
                      onClick={() => {
                        setEditingProjectId(proj._id);
                        setEditData(proj);
                      }}
                      className="text-yellow-500"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(proj._id)}
                      className="text-red-500 ml-auto"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;