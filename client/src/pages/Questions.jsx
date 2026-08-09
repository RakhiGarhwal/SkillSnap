import { useNavigate } from "react-router-dom";
import './Questions.css'

function Questions() {
    const navigate = useNavigate();
  return (
    <div className="questions-page">

      <div className="questions-container">

        <div className="questions-header">
          <p className="form-tag">BUILD YOUR PORTFOLIO</p>

          <h1>
            Tell us about <span>yourself</span>
          </h1>

          <p>
            Answer a few questions and we'll turn your information
            into a professional portfolio.
          </p>
        </div>


        <div className="question-card">

          <div className="progress">
           <div
  className="progress-fill"
  style={{ width: "20%" }}
></div>
          </div>

          <p className="step-text">Step 1 of 5</p>


          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
            />
          </div>


          <div className="form-group">
            <label>Professional Title</label>
            <input
              type="text"
              placeholder="e.g. Data Engineer, Software Developer"
            />
          </div>


          <div className="form-group">
            <label>About You</label>
            <textarea
              placeholder="Tell us a little about yourself..."
              rows="5"
            ></textarea>
          </div>


          <button
  className="next-btn"
  onClick={() => navigate("/skills")}
>
  Next →
</button>

        </div>

      </div>

    </div>
  )
}

export default Questions