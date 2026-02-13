import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import '../styles/RegisterPage.css'

function RegisterPage() {
  const { workshopId } = useParams()
  
  const workshops = {
    'gemini-secrets': {
      title: 'Secrets of Gemini in Education',
      price: '$20',
      duration: '2 hours'
    },
    'ai-for-everyone': {
      title: 'AI for Everyone: Your Guide in Teaching and Life',
      price: '$20',
      duration: '2 hours'
    },
    'ai-strategies': {
      title: 'Strategies of Using AI in Education',
      price: '$20',
      duration: '2 hours'
    }
  }

  const workshop = workshops[workshopId] || workshops['ai-for-everyone']

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    format: 'online',
    preferredDate: '',
    additionalInfo: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStep(2)
  }

  return (
    <div className="register-page">
      <div className="container">
        <div className="page-header">
          <h1>Workshop Registration</h1>
          <p className="workshop-title">{workshop.title}</p>
        </div>

        <div className="registration-steps">
          <div className={`step ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Your Information</div>
          </div>
          <div className={`step ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Payment Instructions</div>
          </div>
          <div className={`step ${step === 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Confirmation</div>
          </div>
        </div>

        {step === 1 && (
          <div className="registration-form-container">
            <div className="workshop-summary">
              <h3>Workshop Details</h3>
              <div className="summary-item">
                <span className="label">Workshop:</span>
                <span className="value">{workshop.title}</span>
              </div>
              <div className="summary-item">
                <span className="label">Duration:</span>
                <span className="value">{workshop.duration}</span>
              </div>
              <div className="summary-item">
                <span className="label">Price:</span>
                <span className="value">{workshop.price}</span>
              </div>
              <div className="summary-item">
                <span className="label">Language:</span>
                <span className="value">Arabic</span>
              </div>
            </div>

            <form className="registration-form" onSubmit={handleSubmit}>
              <h3>Your Information</h3>
              
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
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
                <small>Zoom link will be sent to this email (for online workshops)</small>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number (WhatsApp) *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+961 XX XXX XXX"
                />
                <small>We'll contact you via WhatsApp for updates</small>
              </div>

              <div className="form-group">
                <label htmlFor="format">Preferred Format *</label>
                <select
                  id="format"
                  name="format"
                  value={formData.format}
                  onChange={handleChange}
                  required
                >
                  <option value="online">Online (Zoom)</option>
                  <option value="in-person">In-Person</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="preferredDate">Preferred Date Range</label>
                <input
                  type="text"
                  id="preferredDate"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  placeholder="e.g., Weekends in March"
                />
                <small>Workshops are scheduled based on demand. We'll contact you with available dates.</small>
              </div>

              <div className="form-group">
                <label htmlFor="additionalInfo">Additional Information</label>
                <textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Any questions or special requirements?"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit">
                Continue to Payment Instructions
              </button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="payment-instructions">
            <div className="success-notice">
              <h2>✓ Registration Details Received!</h2>
              <p>Thank you, {formData.name}! Here's how to complete your registration:</p>
            </div>

            <div className="payment-steps-container">
              <h3>Payment Instructions - Wish Money</h3>
              
              <div className="payment-step">
                <div className="payment-step-number">1</div>
                <div className="payment-step-content">
                  <h4>Open Wish Money App</h4>
                  <p>Launch the Wish Money application on your phone</p>
                </div>
              </div>

              <div className="payment-step">
                <div className="payment-step-number">2</div>
                <div className="payment-step-content">
                  <h4>Send Payment</h4>
                  <p>Send <strong>{workshop.price} USD</strong> to:</p>
                  <div className="payment-details">
                    <p><strong>Name:</strong> Rowayda Fawaz</p>
                    <p><strong>Phone:</strong> +961 70 875 883</p>
                  </div>
                </div>
              </div>

              <div className="payment-step">
                <div className="payment-step-number">3</div>
                <div className="payment-step-content">
                  <h4>Send Confirmation</h4>
                  <p>After payment, take a screenshot of the transaction and send it via WhatsApp to:</p>
                  <a href="https://wa.me/96170875883" className="whatsapp-link" target="_blank" rel="noopener noreferrer">
                    📱 +961 70 875 883 (Click to Open WhatsApp)
                  </a>
                  <p className="small-text">Include your name and the workshop title in the message</p>
                </div>
              </div>

              <div className="payment-step">
                <div className="payment-step-number">4</div>
                <div className="payment-step-content">
                  <h4>Wait for Confirmation</h4>
                  <p>You'll receive:</p>
                  <ul>
                    <li>Payment confirmation via WhatsApp</li>
                    <li>Workshop schedule details</li>
                    <li>Zoom link (for online workshops) 24 hours before the session</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="registration-summary">
              <h4>Your Registration Summary:</h4>
              <div className="summary-grid">
                <div className="summary-row">
                  <span className="label">Name:</span>
                  <span className="value">{formData.name}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Email:</span>
                  <span className="value">{formData.email}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Phone:</span>
                  <span className="value">{formData.phone}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Format:</span>
                  <span className="value">{formData.format === 'online' ? 'Online (Zoom)' : 'In-Person'}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Workshop:</span>
                  <span className="value">{workshop.title}</span>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button onClick={() => setStep(1)} className="btn btn-outline">
                ← Back to Edit Information
              </button>
              <a href="https://wa.me/96170875883" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Send Payment Confirmation via WhatsApp →
              </a>
            </div>

            <div className="help-box">
              <h4>Need Help?</h4>
              <p>If you have any questions or issues with payment, please contact us:</p>
              <p>📧 <a href="mailto:rouwayda.fawaz.s@gmail.com">rouwayda.fawaz.s@gmail.com</a></p>
              <p>📱 <a href="tel:+96170875883">+961 70 875 883</a></p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RegisterPage
