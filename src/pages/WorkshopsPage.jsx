import { Link } from 'react-router-dom'
import '../styles/WorkshopsPage.css'
import workshop1 from '../assets/images/workshop1.jpg'
import workshop2 from '../assets/images/workshop2.jpg'
import workshop3 from '../assets/images/workshop3.jpg'

function WorkshopsPage() {
  const workshops = [
    {
      id: 'gemini-secrets',
      title: 'Secrets of Gemini in Education',
      description: 'Discover how to leverage Google\'s powerful Gemini AI to create engaging lessons, generate content, and personalize learning experiences for your students.',
      duration: '2 hours',
      format: 'Online (Zoom) or In-Person',
      price: '$20',
      image: workshop1,
      topics: [
        'Introduction to Gemini AI',
        'Creating lesson plans with Gemini',
        'Generating educational content',
        'Personalized learning strategies',
        'Practical classroom applications'
      ]
    },
    {
      id: 'ai-for-everyone',
      title: 'AI for Everyone: Your Guide in Teaching and Life',
      description: 'A comprehensive workshop covering essential AI tools that can transform both your teaching methods and daily life. Perfect for beginners and experienced educators alike.',
      duration: '2 hours',
      format: 'Online (Zoom) or In-Person',
      price: '$20',
      image: workshop2,
      topics: [
        'Understanding AI fundamentals',
        'ChatGPT for educators',
        'AI tools for productivity',
        'Automating administrative tasks',
        'Ethical considerations in AI use'
      ]
    },
    {
      id: 'ai-strategies',
      title: 'Strategies of Using AI in Education',
      description: 'Advanced techniques and strategic approaches to integrating artificial intelligence into your curriculum effectively and responsibly.',
      duration: '2 hours',
      format: 'Online (Zoom) or In-Person',
      price: '$20',
      image: workshop3,
      topics: [
        'Curriculum integration strategies',
        'Assessment and evaluation with AI',
        'Student engagement techniques',
        'Collaborative AI projects',
        'Measuring learning outcomes'
      ]
    }
  ]

  return (
    <div className="workshops-page">
      <div className="container">
        <div className="page-header">
          <h1>AI Training Workshops</h1>
          <p className="page-subtitle">
            Professional development programs designed specifically for educators in Lebanon
          </p>
        </div>

        <div className="workshops-list">
          {workshops.map((workshop) => (
            <div key={workshop.id} className="workshop-card">
              <div className="workshop-image">
                <img src={workshop.image} alt={workshop.title} />
              </div>
              <div className="workshop-content">
                <h2>{workshop.title}</h2>
                <p className="workshop-description">{workshop.description}</p>
                
                <div className="workshop-details">
                  <div className="detail-item">
                    <span className="detail-label">Duration:</span>
                    <span className="detail-value">{workshop.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Format:</span>
                    <span className="detail-value">{workshop.format}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Price:</span>
                    <span className="detail-value">{workshop.price}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Language:</span>
                    <span className="detail-value">Arabic</span>
                  </div>
                </div>

                <div className="workshop-topics">
                  <h4>What You'll Learn:</h4>
                  <ul>
                    {workshop.topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="workshop-actions">
                  <Link to={`/register/${workshop.id}`} className="btn btn-primary">
                    Register Now
                  </Link>
                  <Link to="/contact" className="btn btn-outline">
                    Ask a Question
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="workshop-info-box">
          <h3>📌 Workshop Information</h3>
          <ul>
            <li>All workshops are conducted in <strong>Arabic</strong></li>
            <li>Available both <strong>online via Zoom</strong> and <strong>in-person</strong></li>
            <li>Each workshop is <strong>2 hours</strong> of interactive learning</li>
            <li>Participants receive a <strong>certificate of completion</strong></li>
            <li>Payment accepted via <strong>Wish Money</strong></li>
            <li>Workshops are scheduled based on demand - <Link to="/contact">contact us</Link> for availability</li>
          </ul>
        </div>

        <div className="corporate-training">
          <h3>Corporate & School Training</h3>
          <p>
            Looking to train your entire teaching staff? We offer customized in-person workshops 
            for schools and educational institutions across Lebanon.
          </p>
          <Link to="/contact" className="btn btn-secondary">Request Corporate Training</Link>
        </div>
      </div>
    </div>
  )
}

export default WorkshopsPage
