import './App.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="text-center">
      <h2 className="mb-3">About Us</h2>
      <p className="alert alert-info">
        This React Lab project is a practice application to explore <strong>React Router</strong>, 
        <strong> Bootstrap</strong>, and file linking in a real-world setup.
      </p>
      <p>
        We aim to create clean, modern, and responsive apps that are easy to navigate and visually appealing.
      </p>
      <button className="btn btn-primary mt-3">Learn More</button>
    </div>
  );
}

function Contact() {
  return (
    <div className="text-center">
      <h2 className="mb-3">Contact Us</h2>
      <p className="alert alert-warning">
        Got questions or feedback? We'd love to hear from you!
      </p>
      <form className="w-50 mx-auto">
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Your Name" />
        </div>
        <div className="mb-3">
          <input type="email" className="form-control" placeholder="Your Email" />
        </div>
        <div className="mb-3">
          <textarea className="form-control" rows="3" placeholder="Your Message"></textarea>
        </div>
        <button type="submit" className="btn btn-success">Send Message</button>
      </form>
    </div>
  );
}

function Services() {
  return (
    <div className="text-center">
      <h2 className="mb-3">Our Services</h2>
      <p className="alert alert-info">We offer top-notch React development and design solutions!</p>
      <a href="/files/ITSS MEEE!!.docx" className="btn btn-primary" target="_blank" rel="noreferrer">
        Download ITSME!! (DOCX)
      </a>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center">
      <h2 className="mb-3">Welcome to the Home Page</h2>
      <p>
        <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn btn-success">
          Go to React Docs
        </a>
      </p>
      <p>
        <a href="/files/WESLEY.pdf" target="_blank" className="btn btn-outline-dark">
          Download WESLEY (PDF)
        </a>
      </p>
      <p>
        <a href="/files/ITSS MEEE!!.docx" target="_blank" className="btn btn-outline-primary">
          Download ITSME!! (DOCX)
        </a>
      </p>
      <p>
        <a href="#section1" className="btn btn-warning">Jump to Section 1</a>
      </p>
      <p>
        <a href="#section2" className="btn btn-danger">Jump to Section 2</a>
      </p>

      <div style={{ marginTop: "200px" }} id="section1">
        <h3>Section 1</h3>
        <p className="alert alert-secondary">This is a specific point in the page.</p>
      </div>

      <div style={{ marginTop: "200px" }} id="section2">
        <h3>Section 2</h3>
        <p className="alert alert-success">This is another section you can jump to.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
