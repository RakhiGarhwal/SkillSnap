import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Questions from './pages/Questions'
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Generate from "./pages/Generate";
import Portfolio from "./pages/Portfolio";
import Templates from "./pages/Templates";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
<Route path="/generate" element={<Generate />} />
<Route path="/portfolio" element={<Portfolio />} />
<Route path="/templates" element={<Templates />} />
<Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App