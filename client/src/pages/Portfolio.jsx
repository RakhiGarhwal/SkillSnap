import "./Portfolio.css";

function Portfolio() {
  const selectedDesign =
    localStorage.getItem("selectedDesign") || "modern";

  const selectedPalette =
    localStorage.getItem("selectedPalette") || "teal";

  const palettes = {
    teal: {
      primary: "#321E48",
      accent: "#34A99D",
      background: "#E9FAFA",
      card: "#FFFFFF",
      text: "#321E48",
      muted: "#52708D",
      border: "#BDEBE7",
    },

    green: {
      primary: "#1B5E20",
      accent: "#66BB6A",
      background: "#F0F8F0",
      card: "#FFFFFF",
      text: "#1B5E20",
      muted: "#527052",
      border: "#C8E6C9",
    },

    rose: {
      primary: "#403D88",
      accent: "#AF719D",
      background: "#FFF5F8",
      card: "#FFFFFF",
      text: "#403D88",
      muted: "#765F78",
      border: "#E8C8DC",
    },

    coral: {
      primary: "#6D3B47",
      accent: "#E76F51",
      background: "#FFF6EC",
      card: "#FFFFFF",
      text: "#6D3B47",
      muted: "#80665D",
      border: "#F5D0B0",
    },

    aqua: {
      primary: "#124170",
      accent: "#67C090",
      background: "#EEFFF7",
      card: "#FFFFFF",
      text: "#124170",
      muted: "#526F70",
      border: "#BDE8D3",
    },

    blue: {
      primary: "#355872",
      accent: "#7AAACE",
      background: "#F4FAFF",
      card: "#FFFFFF",
      text: "#355872",
      muted: "#60798C",
      border: "#C8E0F2",
    },

    mint: {
      primary: "#1A312C",
      accent: "#89D7B7",
      background: "#F4FBF7",
      card: "#FFFFFF",
      text: "#1A312C",
      muted: "#60766F",
      border: "#C5E8D9",
    },

    sunset: {
      primary: "#6D3B47",
      accent: "#F4A261",
      background: "#FFF7ED",
      card: "#FFFFFF",
      text: "#6D3B47",
      muted: "#80675C",
      border: "#F3D2B0",
    },
  };

  const colors = palettes[selectedPalette] || palettes.teal;

  return (
    <div
      className={`portfolio-page design-${selectedDesign}`}
      style={{
        "--primary": colors.primary,
        "--accent": colors.accent,
        "--background": colors.background,
        "--card": colors.card,
        "--text": colors.text,
        "--muted": colors.muted,
        "--border": colors.border,
      }}
    >

      {/* NAVBAR */}

      <nav className="portfolio-navbar">

        <div className="portfolio-logo">
          Skill<span>Snap</span>
        </div>

        <button className="download-btn">
          Download Portfolio
        </button>

      </nav>


      <main className="portfolio-container">

        {/* HERO */}

        <section className="portfolio-hero">

          <div className="hero-inner">

            <p className="portfolio-tagline">
              PROFESSIONAL PORTFOLIO
            </p>

            <h1>
              Your Name
            </h1>

            <h2>
              Data Engineer
            </h2>

            <p className="portfolio-about">
              A passionate professional building meaningful
              projects with technology and creativity.
            </p>

            <div className="hero-buttons">

              <button className="primary-btn">
                Explore My Work
              </button>

              <button className="secondary-btn">
                Contact Me
              </button>

            </div>

          </div>

        </section>


        {/* ABOUT */}

        <section className="portfolio-section about-section">

          <div className="section-label">
            ABOUT ME
          </div>

          <h2>
            Turning ideas into meaningful solutions.
          </h2>

          <p>
            I am a passionate technology enthusiast interested
            in building useful products, working with data and
            solving real-world problems through technology.
          </p>

        </section>


        {/* SKILLS */}

        <section className="portfolio-section">

          <div className="section-label">
            MY EXPERTISE
          </div>

          <h2>Skills</h2>

          <div className="skill-list">

            <span>Python</span>
            <span>SQL</span>
            <span>Java</span>
            <span>React</span>
            <span>AWS</span>

          </div>

        </section>


        {/* PROJECTS */}

        <section className="portfolio-section">

          <div className="section-label">
            SELECTED WORK
          </div>

          <h2>Projects</h2>

          <div className="projects-grid">

            <div className="project-card">

              <div className="project-number">
                01
              </div>

              <h3>
                AI Portfolio Generator
              </h3>

              <p>
                An AI-powered platform that helps users create
                professional portfolio websites from their
                skills, experience and projects.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>AI</span>
                <span>Python</span>
              </div>

              <button className="project-btn">
                View Project →
              </button>

            </div>


            <div className="project-card">

              <div className="project-number">
                02
              </div>

              <h3>
                Data Analytics Project
              </h3>

              <p>
                A data-driven project focused on analysing
                information and transforming it into useful
                insights.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>SQL</span>
                <span>AWS</span>
              </div>

              <button className="project-btn">
                View Project →
              </button>

            </div>

          </div>

        </section>


        {/* EDUCATION */}

        <section className="portfolio-section">

          <div className="section-label">
            MY JOURNEY
          </div>

          <h2>
            Education & Experience
          </h2>

          <div className="experience-box">

            <div className="experience-year">
              2024 — Present
            </div>

            <div>
              <h3>
                B.Tech Computer Science
              </h3>

              <p>
                Computer Science and Engineering
              </p>
            </div>

          </div>

        </section>


        {/* CONTACT */}

        <section className="contact-section">

          <p className="section-label">
            LET'S CONNECT
          </p>

          <h2>
            Have an idea?
            <br />
            Let's build something together.
          </h2>

          <button className="primary-btn">
            Get In Touch →
          </button>

        </section>

      </main>

    </div>
  );
}

export default Portfolio;