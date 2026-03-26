export default function Modern({ data }) {
  return (
    <div style={{
      background: "#0f172a",
      color: "white",
      minHeight: "100vh",
      padding: "30px"
    }}>
      <h1 style={{ color: "#38bdf8" }}>{data.name}</h1>
      <p>{data.bio}</p>

      <h2>Skills</h2>
      <div>
        {data.skills.map((skill, i) => (
          <span key={i} style={{
            marginRight: "10px",
            padding: "5px 10px",
            border: "1px solid #38bdf8"
          }}>
            {skill}
          </span>
        ))}
      </div>

      <h2 style={{ marginTop: "20px" }}>Projects</h2>
      {data.projects.map((project) => (
        <div key={project._id} style={{
          border: "1px solid #444",
          padding: "10px",
          margin: "10px 0"
        }}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
}