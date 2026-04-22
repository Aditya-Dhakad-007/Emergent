import { Link } from 'react-router-dom'
import '../App.css'

function LandingPage() {
  const pillars = [
    {
      title: 'For Students',
      items: [
        'Take skill assessments and coding challenges',
        'Track scores and improve weak areas',
        'Get discovered by recruiters',
      ],
    },
    {
      title: 'For Recruiters',
      items: [
        'Search candidates by skills and score',
        'Filter based on assessment completion',
        'Shortlist top candidates faster',
      ],
    },
    {
      title: 'For Admins',
      items: [
        'Create and manage assessments',
        'Monitor platform analytics',
        'Moderate users and activities',
      ],
    },
  ]

  return (
    <main className="page">
      <header className="topbar container">
        <p className="brand">Emergent</p>
        <Link to="/login" className="ghost-btn link-btn">
          Get Started
        </Link>
      </header>

      <section className="hero container">
        <p className="badge">Skill-Based Hiring, Powered by Intelligent Evaluation</p>
        <h1>
          Hire on Skills,
          <span> Not Just Resumes.</span>
        </h1>
        <p className="lead">
          Emergent connects talented candidates with forward-thinking companies
          through verified, objective skill assessments.
        </p>
        <div className="hero-actions">
          <Link to="/login" className="primary-btn link-btn">
            Start For Free
          </Link>
          <button className="text-btn">See How It Works</button>
        </div>
        <div className="hero-stats">
          <article>
            <p className="value">94%</p>
            <p className="label">placement rate</p>
          </article>
          <article>
            <p className="value">88%</p>
            <p className="label">recruiter satisfaction</p>
          </article>
          <article>
            <p className="value">79%</p>
            <p className="label">coding pass rate</p>
          </article>
        </div>
      </section>

      <section className="metrics container">
        <article>
          <p>10K+</p>
          <span>Students</span>
        </article>
        <article>
          <p>500+</p>
          <span>Companies</span>
        </article>
        <article>
          <p>50+</p>
          <span>Skills</span>
        </article>
        <article>
          <p>98%</p>
          <span>Satisfaction</span>
        </article>
      </section>

      <section className="stakeholders container">
        <h2>
          Built for every <span>stakeholder</span>
        </h2>
        <p>One platform, three powerful role-based experiences.</p>
        <div className="cards">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="card">
              <h3>{pillar.title}</h3>
              <ul>
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="workflow container">
        <h2>How it works</h2>
        <p>Three simple steps from signup to your dream hire.</p>
        <div className="steps">
          <article>
            <h4>Create Profile</h4>
            <p>Sign up and complete your role-specific profile.</p>
          </article>
          <article>
            <h4>Take Assessments</h4>
            <p>Complete MCQ tests and coding challenges.</p>
          </article>
          <article>
            <h4>Get Discovered</h4>
            <p>Recruiters find and shortlist candidates by score.</p>
          </article>
        </div>
      </section>

      <section className="cta container">
        <h2>Ready to find your next great hire?</h2>
        <p>
          Join thousands already using Emergent to connect verified skills with
          real opportunities.
        </p>
        <Link to="/login" className="cta-btn link-btn">
          Get Started - It's Free
        </Link>
      </section>
    </main>
  )
}

export default LandingPage
