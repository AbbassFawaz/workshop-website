import '../styles/AboutPage.css'
import rowayda from '../assets/images/rowayda-profile.jpg'

function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>About Rowayda Fawaz</h1>
          <p className="page-subtitle">Certified AI Trainer & EdTech Specialist</p>
        </div>

        <div className="about-content">
          <div className="about-image">
            <img src={rowayda} alt="Rowayda Fawaz" />
          </div>
          <div className="about-text">
            <h2>Empowering Educators Through AI</h2>
            <p className="lead">
              Rowayda Fawaz is a certified trainer accredited by the EdTech Syndicate in Lebanon 
              and a graduate of the Lebanese University, Faculty of Sciences. Specializing in AI 
              in education, Rowayda delivers practical workshops that empower educators and 
              professionals to use artificial intelligence effectively.
            </p>
            
            <div className="credentials">
              <h3>Credentials & Expertise</h3>
              <ul>
                <li>✓ Certified by EdTech Syndicate Lebanon</li>
                <li>✓ Graduate of Lebanese University, Faculty of Sciences</li>
                <li>✓ Specialized in AI applications for education</li>
                <li>✓ Experienced in both online and in-person training</li>
                <li>✓ Featured speaker on educational technology</li>
              </ul>
            </div>

            <div className="mission">
              <h3>Mission</h3>
              <p>
                To bridge the gap between cutting-edge AI technology and practical classroom 
                application, making artificial intelligence accessible and beneficial for 
                educators across Lebanon and beyond.
              </p>
            </div>

            <div className="approach">
              <h3>Teaching Approach</h3>
              <p>
                Every workshop is designed to be hands-on and immediately applicable. Participants 
                don't just learn about AI – they learn how to use it effectively in their daily 
                teaching practice. The focus is always on practical implementation, ethical 
                considerations, and measurable improvements in teaching effectiveness.
              </p>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Educators Trained</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">Workshops Delivered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">20+</div>
            <div className="stat-label">Schools Partnered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
        </div>

        <div className="testimonials">
          <h2>What Educators Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-text">
                "Rowayda's workshop completely changed how I approach lesson planning. The AI 
                tools she taught us have saved me hours of work every week!"
              </p>
              <p className="testimonial-author">- Sarah M., High School Teacher</p>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "Practical, engaging, and immediately useful. This wasn't just theory – 
                we left with tools we could use the very next day in our classrooms."
              </p>
              <p className="testimonial-author">- Ahmad K., University Lecturer</p>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "As a school administrator, I've seen firsthand how Rowayda's training has 
                transformed our teachers' confidence with technology."
              </p>
              <p className="testimonial-author">- Nadia L., School Principal</p>
            </div>
          </div>
        </div>

        <div className="cta-box">
          <h3>Ready to Learn?</h3>
          <p>Join the growing community of educators leveraging AI for better teaching outcomes.</p>
          <div className="cta-buttons">
            <a href="/workshops" className="btn btn-primary">View Workshops</a>
            <a href="/contact" className="btn btn-outline">Get in Touch</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
