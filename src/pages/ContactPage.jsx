import { useState } from 'react'
import '../styles/ContactPage.css'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // For now, we'll just show a success message
    // Later we can integrate EmailJS or backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    }, 3000)
  }

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Contact Us</h1>
          <p className="page-subtitle">
            Have questions? Want to schedule a workshop? We'd love to hear from you!
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            
            <div className="contact-method">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <h4>Email</h4>
                <a href="mailto:rouwayda.fawaz.s@gmail.com">rouwayda.fawaz.s@gmail.com</a>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">📱</div>
              <div className="contact-details">
                <h4>Phone / WhatsApp</h4>
                <a href="tel:+96170875883">+961 70 875 883</a>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">👥</div>
              <div className="contact-details">
                <h4>Facebook</h4>
                <a href="https://www.facebook.com/profile.php?id=61577228993519" target="_blank" rel="noopener noreferrer">
                  Visit Our Page
                </a>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">🌍</div>
              <div className="contact-details">
                <h4>Location</h4>
                <p>Lebanon</p>
                <p className="small-text">Serving educators nationwide</p>
              </div>
            </div>

            <div className="quick-links">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="/workshops">Browse Workshops</a></li>
                <li><a href="/register/ai-for-everyone">Register for a Workshop</a></li>
                <li><a href="/about">About Rowayda</a></li>
              </ul>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Send a Message</h2>
            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your message has been sent. We'll get back to you soon!
              </div>
            )}
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+961 XX XXX XXX"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="workshop-inquiry">Workshop Inquiry</option>
                  <option value="corporate-training">Corporate Training Request</option>
                  <option value="technical-question">Technical Question</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How do I register for a workshop?</h4>
              <p>Visit our <a href="/workshops">Workshops page</a>, choose your desired workshop, and click "Register Now" to get started.</p>
            </div>
            <div className="faq-item">
              <h4>What payment methods do you accept?</h4>
              <p>We currently accept payments via Wish Money. Detailed payment instructions will be provided upon registration.</p>
            </div>
            <div className="faq-item">
              <h4>Are workshops available in English?</h4>
              <p>Currently, all workshops are conducted in Arabic to best serve our Lebanese educator community.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer corporate training?</h4>
              <p>Yes! We provide customized in-person workshops for schools and institutions. <a href="#contact">Contact us</a> for details.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
