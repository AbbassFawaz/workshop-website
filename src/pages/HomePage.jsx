import { Link } from 'react-router-dom'
import '../styles/HomePage.css'

function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Empower Your Teaching with AI</h1>
            <p className="hero-subtitle">
              Professional AI training workshops for educators in Lebanon
            </p>
            <p className="hero-description">
              Join Rowayda Fawaz, certified EdTech trainer, and discover how artificial intelligence 
              can transform your teaching methods and enhance student engagement.
            </p>
            <div className="hero-buttons">
              <Link to="/workshops" className="btn btn-primary">View Workshops</Link>
              <Link to="/register/ai-for-everyone" className="btn btn-secondary">Register Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Technogène?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Certified Training</h3>
              <p>Accredited by the EdTech Syndicate in Lebanon</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Expertise</h3>
              <p>Specialized in AI applications for education</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>Practical Workshops</h3>
              <p>Hands-on training with real-world applications</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Flexible Delivery</h3>
              <p>Available online via Zoom or in-person</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Workshops */}
      <section className="featured-workshops">
        <div className="container">
          <h2 className="section-title">Featured Workshops</h2>
          <div className="workshops-preview">
            <div className="workshop-preview-card">
              <h3>Secrets of Gemini in Education</h3>
              <p>Unlock the power of Google's Gemini AI for educational purposes</p>
              <Link to="/register/gemini-secrets" className="btn btn-outline">Learn More</Link>
            </div>
            <div className="workshop-preview-card">
              <h3>AI for Everyone: Teaching & Life</h3>
              <p>Comprehensive guide to using AI in your daily teaching and personal life</p>
              <Link to="/register/ai-for-everyone" className="btn btn-outline">Learn More</Link>
            </div>
            <div className="workshop-preview-card">
              <h3>Strategies of Using AI in Education</h3>
              <p>Advanced techniques for integrating AI into your curriculum</p>
              <Link to="/register/ai-strategies" className="btn btn-outline">Learn More</Link>
            </div>
          </div>
          <div className="text-center" style={{marginTop: '2rem'}}>
            <Link to="/workshops" className="btn btn-primary">View All Workshops</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Teaching?</h2>
          <p>Join hundreds of educators who have already enhanced their skills with AI</p>
          <Link to="/contact" className="btn btn-large">Get Started Today</Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
