import { useNavigate } from "react-router-dom";
import "./Projects.css";

function Projects() {
  const navigate = useNavigate();

  return (
    <div className="projects-page">

      <div className="projects-header">
        <h1>
          Your <span>Projects</span>
        </h1>

        <p>
          Showcase the projects that highlight your skills and experience.
        </p>
      </div>

      <div className="projects-card">

        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: "60%" }}
          ></div>
        </div>

        <p className="step-text">Step 3 of 5</p>

        <label>Project Name</label>
        <input
          type="text"
          placeholder="e.g. AI Portfolio Generator"
        />

        <label>Project Description</label>
        <textarea
          placeholder="Describe what you built and what problem it solves..."
        ></textarea>

        <label>Technologies Used</label>
        <input
          type="text"
          placeholder="e.g. React, Node.js, Python, MySQL"
        />

        <label>Project Link</label>
        <input
          type="text"
          placeholder="e.g. https://github.com/username/project"
        />

        <div className="project-buttons">
          <button
            className="back-btn"
            onClick={() => navigate("/skills")}
          >
            ← Back
          </button>

          <button
            className="next-btn"
            onClick={() => navigate("/experience")}
          >
            Next →
          </button>
        </div>

      </div>

    </div>
  );
}

export default Projects;