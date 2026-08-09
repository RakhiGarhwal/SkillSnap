import { useNavigate } from "react-router-dom";
import "./Generate.css";

function Generate() {
  const navigate = useNavigate();

  return (
    <div className="generate-page">

      <div className="generate-card">

        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: "100%" }}
          ></div>
        </div>

        <p className="step-text">Step 5 of 5</p>

        <div className="generate-content">

          <div className="sparkle">✨</div>

          <h1>
            Your portfolio is
            <span> ready to generate!</span>
          </h1>

          <p>
            We've collected everything we need.
            Click below to create your professional portfolio.
          </p>

          <button
  className="generate-btn"
  onClick={() => navigate("/templates")}
>
  ✨ Generate My Portfolio
</button>

          <button
            className="back-generate"
            onClick={() => navigate("/experience")}
          >
            ← Go Back
          </button>

        </div>

      </div>

    </div>
  );
}

export default Generate;