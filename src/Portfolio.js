import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./Portfolio.css";

function Portfolio() {
  const { username } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`https://codefolio-backend-production.up.railway.app/api/auth/portfolio/${username}`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [username]);

  if (!data) return <h2>Loading...</h2>;

  return (
  <div className="container">
    <div className="card">
      <h1>{data.name}</h1>
      <p className="bio">{data.bio}</p>

      <div className="section">
        <h2>Skills</h2>
        <div className="skills">
          {data.skills.map((skill, index) => (
            <span key={index} className="skill">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Projects</h2>
        {data.projects.map((project) => (
          <div key={project._id} className="project">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
}

export default Portfolio;