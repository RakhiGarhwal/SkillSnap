import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Templates.css";

const designs = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean, minimal and professional",
    className: "preview-modern",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold layout for creative minds",
    className: "preview-creative",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Perfect for corporate portfolios",
    className: "preview-professional",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple, elegant and distraction-free",
    className: "preview-minimal",
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Premium and sophisticated",
    className: "preview-elegant",
  },
  {
    id: "bold",
    name: "Bold",
    description: "Strong visual personality",
    className: "preview-bold",
  },
];

const palettes = [
  {
    id: "teal",
    name: "Ocean Teal",
    colors: ["#D9FFF4", "#65DCD5", "#43637F", "#321E48"],
  },
  {
    id: "green",
    name: "Fresh Green",
    colors: ["#E8F5E9", "#A5D6A7", "#66BB6A", "#1B5E20"],
  },
  {
    id: "rose",
    name: "Rose Bloom",
    colors: ["#F8B2B2", "#AF719D", "#8B639B", "#403D88"],
  },
  {
    id: "coral",
    name: "Warm Coral",
    colors: ["#FF9A86", "#FFB399", "#FFD6A6", "#FFF0BE"],
  },
  {
    id: "aqua",
    name: "Aqua Breeze",
    colors: ["#AAFFC7", "#67C090", "#215B63", "#124170"],
  },
  {
    id: "blue",
    name: "Sky Blue",
    colors: ["#F7F8F0", "#9CD5FF", "#7AAACE", "#355872"],
  },
  {
    id: "mint",
    name: "Mint Calm",
    colors: ["#FFF4E1", "#89D7B7", "#428475", "#1A312C"],
  },
  {
    id: "sunset",
    name: "Sunset Glow",
    colors: ["#F6D8B8", "#F4A261", "#E76F51", "#6D3B47"],
  },
];

function Templates() {
  const navigate = useNavigate();

  const [selectedDesign, setSelectedDesign] = useState("modern");
  const [selectedPalette, setSelectedPalette] = useState("teal");

  const handleContinue = () => {
    localStorage.setItem("selectedDesign", selectedDesign);
    localStorage.setItem("selectedPalette", selectedPalette);

    navigate("/portfolio");
  };

  return (
    <div className="templates-page">

      <div className="templates-header">
        <p className="templates-tag">PERSONALIZE YOUR PORTFOLIO</p>

        <h1>
          Choose your <span>style</span>
        </h1>

        <p className="templates-subtitle">
          Pick a design and color palette that matches your personality.
        </p>
      </div>


      {/* DESIGNS */}

      <section className="selection-section">

        <div className="section-heading">
          <div>
            <h2>Choose a Design</h2>
            <p>Select the layout you like the most.</p>
          </div>

          <span className="selected-label">
            {designs.find((d) => d.id === selectedDesign)?.name}
          </span>
        </div>


        <div className="design-grid">

          {designs.map((design) => (

            <div
              key={design.id}
              className={`design-card ${
                selectedDesign === design.id ? "selected" : ""
              }`}
              onClick={() => setSelectedDesign(design.id)}
            >

              <div className={`design-preview ${design.className}`}>

                <div className="mini-nav">
                  <span></span>
                  <div>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>

                <div className="mini-content">

                  <small>PORTFOLIO</small>

                  <div className="mini-title"></div>

                  <div className="mini-title short"></div>

                  <div className="mini-text"></div>
                  <div className="mini-text small"></div>

                  <div className="mini-button"></div>

                </div>

              </div>


              <div className="design-info">

                <div>
                  <h3>{design.name}</h3>
                  <p>{design.description}</p>
                </div>

                <div className="select-circle">
                  {selectedDesign === design.id && "✓"}
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* COLOR PALETTES */}

      <section className="selection-section palette-section">

        <div className="section-heading">
          <div>
            <h2>Choose a Color Palette</h2>
            <p>Make your portfolio feel uniquely yours.</p>
          </div>

          <span className="selected-label">
            {palettes.find((p) => p.id === selectedPalette)?.name}
          </span>
        </div>


        <div className="palette-grid">

          {palettes.map((palette) => (

            <div
              key={palette.id}
              className={`palette-card ${
                selectedPalette === palette.id ? "selected" : ""
              }`}
              onClick={() => setSelectedPalette(palette.id)}
            >

              <div className="palette-colors">

                {palette.colors.map((color) => (
                  <div
                    key={color}
                    style={{ backgroundColor: color }}
                  ></div>
                ))}

              </div>


              <div className="palette-info">

                <div>
                  <h3>{palette.name}</h3>

                  <div className="color-codes">
                    {palette.colors.map((color) => (
                      <span
                        key={color}
                        style={{ backgroundColor: color }}
                      ></span>
                    ))}
                  </div>
                </div>

                <div className="select-circle">
                  {selectedPalette === palette.id && "✓"}
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* CONTINUE */}

      <div className="continue-container">

        <button
          className="continue-btn"
          onClick={handleContinue}
        >
          Continue to Your Portfolio →
        </button>

        <p>
          You can change your design and colors later.
        </p>

      </div>

    </div>
  );
}

export default Templates;