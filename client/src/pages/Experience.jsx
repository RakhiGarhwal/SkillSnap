import { useNavigate } from "react-router-dom";
import "./Experience.css";

function Experience() {
  const navigate = useNavigate();

  return (
    <div className="experience-page">

      <div className="experience-header">
        <h1>
          Your <span>Experience</span>
        </h1>

        <p>
          Tell us about your education and professional experience.
        </p>
      </div>

      <div className="experience-card">

        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: "80%" }}
          ></div>
        </div>

        <p className="step-text">Step 4 of 5</p>

        <label>Highest Education</label>
        <input
          type="text"
          placeholder="e.g. B.Tech Computer Science"
        />

        <label>College / University</label>
        <input
          type="text"
          placeholder="e.g. KIET Group of Institutions"
        />

        <label>Work Experience</label>
        <textarea
          placeholder="Describe your internship, job or other professional experience..."
        ></textarea>

        <label>Achievements</label>
        <textarea
          placeholder="Mention your achievements, certifications, hackathons, awards..."
        ></textarea>

        <div className="experience-buttons">

          <button
            className="back-btn"
            onClick={() => navigate("/projects")}
          >
            ← Back
          </button>

          <button
            className="next-btn"
            onClick={() => navigate("/generate")}
          >
            Next →
          </button>

        </div>

      </div>
    </div>
  );
}

export default Experience;