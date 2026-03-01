import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProfilePage() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch(`https://codefolio-backend-production.up.railway.app/api/users/profile/${username}`)
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err));
  }, [username]);

  if (!profile) return <h2>Loading...</h2>;

  return (
  <div style={{
    minHeight: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "40px"
  }}>
    <div style={{
      maxWidth: "900px",
      margin: "auto"
    }}>

      <div style={{
        background: "#1e293b",
        padding: "30px",
        borderRadius: "12px",
        marginBottom: "40px"
      }}>
        <h1 style={{ fontSize: "32px" }}>{profile.name}</h1>
        <p style={{ color: "#94a3b8" }}>@{profile.username}</p>
        <p style={{ marginTop: "15px" }}>
          {profile.bio || "No bio added yet."}
        </p>
      </div>

      <h2 style={{ marginBottom: "20px" }}>Projects</h2>

      {profile.projects.length === 0 && (
        <p>No projects yet.</p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {profile.projects.map(project => (
          <div key={project._id} style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px"
          }}>
            <h3>{project.title}</h3>
            <p style={{ color: "#cbd5e1", marginTop: "10px" }}>
              {project.description}
            </p>
          </div>
        ))}
      </div>

    </div>
  </div>
);
}
export default ProfilePage;