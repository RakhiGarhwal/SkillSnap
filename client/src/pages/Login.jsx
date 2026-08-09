import { Link } from "react-router-dom";
import './Login.css'

function Login() {
  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-logo">
          SkillSnap
        </div>

        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Login to continue building your portfolio
        </p>

        <form>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

       <p className="signup-text">
  Don't have an account?{" "}
  <Link to="/signup">Sign up</Link>
</p>
      </div>

    </div>
  )
}

export default Login