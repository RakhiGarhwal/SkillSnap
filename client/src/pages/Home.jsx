import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="app">

      <nav className="navbar">

        <div className="logo">
          SkillSnap
        </div>

        <div className="nav-links">

          <button
            className="login-btn"
            onClick={() => navigate('/login')}
          >
            Login
          </button>

          <button
  className="create-btn"
  onClick={() => window.location.href = '/questions'}
>
  Create Your Website
</button>

        </div>

      </nav>


      <main className="hero">

        <div className="hero-content">

          <p className="tagline hero-animate hero-animate-1">
  AI-POWERED PORTFOLIO GENERATOR
</p>

<h1 className="hero-animate hero-animate-2">
  Build your portfolio
  <br />
  <span>with AI ✨</span>
</h1>

<p className="hero-description hero-animate hero-animate-3">
  Turn your skills, projects and experience into
  a beautiful professional portfolio website.
</p>

<button
  className="hero-btn hero-animate hero-animate-4"
  onClick={() => navigate('/login')}
>
  Create Your Website
</button>
        </div>

      </main>

    </div>
  )
}

export default Home