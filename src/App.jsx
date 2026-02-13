import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import WorkshopsPage from './pages/WorkshopsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import RegisterPage from './pages/RegisterPage'
import './styles/App.css'
import logo from './assets/images/technogene-logo.jpg'
import { BrowserRouter } from 'react-router-dom';

<BrowserRouter basename="/workshop-website/">
  <App />
</BrowserRouter>


function App() {
  return (
    <Router>
      <div className="app">
        {/* Navigation */}
        <nav className="navbar">
          <div className="container">
            <div className="nav-brand">
              <img src={logo} alt="Technogène Logo" className="nav-logo" />
              <h2>TECHNOGÈNE</h2>
            </div>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/workshops">Workshops</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/register/:workshopId" element={<RegisterPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>TECHNOGÈNE</h3>
                <p>Empowering educators with AI tools and techniques</p>
              </div>
              <div className="footer-section">
                <h4>Contact</h4>
                <p>Email: rouwayda.fawaz.s@gmail.com</p>
                <p>Phone: +961 70 875 883</p>
              </div>
              <div className="footer-section">
                <h4>Follow Us</h4>
                <a href="https://www.facebook.com/profile.php?id=61577228993519" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 Technogène - Trainer Rowayda Fawaz. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
