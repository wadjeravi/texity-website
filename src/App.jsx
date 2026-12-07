import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import Contact from "./pages/Contact.jsx";

const linkClass = ({ isActive }) => (isActive ? "active" : undefined);

export default function App() {
  return (
    <>
      <header>
        <div className="wrap nav">
          <NavLink to="/" className="brand">
            Texity Technology
          </NavLink>
          <nav className="links">
            <NavLink to="/" className={linkClass} end>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="/privacy" className={linkClass}>
              Privacy Policy
            </NavLink>
            <NavLink to="/terms" className={linkClass}>
              Terms
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer>
        <div className="wrap">
          <div>Texity Technology Pvt Ltd · Pune, India</div>
          <div>Directors: Aishwarya Dadage, Renuka Wadje</div>
          <div>© {new Date().getFullYear()} Texity Technology Pvt Ltd. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}