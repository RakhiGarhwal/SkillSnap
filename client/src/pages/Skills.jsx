import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Skills.css";

function Skills() {
  const navigate = useNavigate();

  const [skills, setSkills] = useState("");
  const [expertise, setExpertise] = useState("");
  const [technologies, setTechnologies] = useState("");

  const handleNext = () => {
    navigate("/experience");
  };

  return (
    <div className="skills-page">

      <div className="skills-header">
        <h1>
          Tell us about your <span>skills</span>
        </h1>

        <p>
          Add your skills and technologies to make your portfolio stand out.
        </p>
      </div>

      <div className="skills-card">

        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>

        <p className="step-text">Step 2 of 5</p>

        <label>Your Skills</label>
        <input
          type="text"
          placeholder="e.g. Python, SQL, Java, C++"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <label>Areas of Expertise</label>
        <input
          type="text"
          placeholder="e.g. Data Engineering, AI, Web Development"
          value={expertise}
          onChange={(e) => setExpertise(e.target.value)}
        />

        <label>Technologies You Use</label>
        <textarea
          placeholder="e.g. React, Node.js, MySQL, Git, AWS..."
          value={technologies}
          onChange={(e) => setTechnologies(e.target.value)}
        />

        <div className="button-row">
          <button
            className="back-btn"
            onClick={() => navigate("/questions")}
          >
            ← Back
          </button>

          <button
  className="next-btn"
  onClick={() => navigate("/projects")}
>
  Next →
</button>
        </div>

      </div>
    </div>
  );
}

export default Skills;