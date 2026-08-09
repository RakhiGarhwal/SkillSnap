import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="signup-page">

      <div className="signup-card">

        <div className="signup-logo">
          Skill<span>Snap</span>
        </div>

        <h1>Create your account</h1>

        <p className="signup-subtitle">
          Start building your professional portfolio today.
        </p>


        <form>

          <div className="signup-input-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
            />
          </div>


          <div className="signup-input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>


          <div className="signup-input-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Create a password"
            />
          </div>


          <div className="signup-input-group">
            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm your password"
            />
          </div>


          <button
            type="submit"
            className="signup-submit"
          >
            Create Account
          </button>

        </form>


        <p className="login-text">
          Already have an account?

          <span onClick={() => navigate("/login")}>
            {" "}Login
          </span>
        </p>

      </div>

    </div>
  );
}

export default Signup;