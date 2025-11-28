import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Christ Liberation Ministry</h1>
            <p className="hero-subtitle">
              Experience freedom in Christ through worship, fellowship, and service
            </p>
            <div className="hero-buttons">
              <Link to="/services" className="btn btn-primary">Join Us This Sunday</Link>
              <Link to="/about" className="btn btn-secondary">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="container">
          <h2 className="section-title">Welcome Home</h2>
          <p className="section-text">
            At Christ Liberation Ministry, we believe that true freedom comes through a
            relationship with Jesus Christ. Whether you're seeking spiritual growth,
            community, or a place to worship, you'll find a warm welcome here.
          </p>
          <p className="section-text">
            We are a diverse community united by faith, dedicated to spreading God's love
            and making a positive impact in our neighborhood and beyond.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">✝</div>
              <h3>Faith</h3>
              <p>Rooted in the Word of God and strengthened through prayer and worship</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤</div>
              <h3>Love</h3>
              <p>Demonstrating Christ's love through compassion and service to all</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🕊</div>
              <h3>Liberation</h3>
              <p>Empowering individuals to find freedom and purpose in Christ</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Community</h3>
              <p>Building authentic relationships and supporting one another in faith</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="schedule-section">
        <div className="container">
          <h2 className="section-title">Join Us for Worship</h2>
          <div className="schedule-grid">
            <div className="schedule-card">
              <h3>Sunday Service</h3>
              <p className="time">10:00 AM</p>
              <p>Join us for uplifting worship, inspiring messages, and fellowship</p>
            </div>
            <div className="schedule-card">
              <h3>Wednesday Bible Study</h3>
              <p className="time">7:00 PM</p>
              <p>Dive deeper into God's Word and grow in your faith journey</p>
            </div>
            <div className="schedule-card">
              <h3>Friday Prayer Meeting</h3>
              <p className="time">6:30 PM</p>
              <p>Come together in prayer and intercession for our community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Take the Next Step?</h2>
          <p>We'd love to meet you and help you on your faith journey</p>
          <Link to="/contact" className="btn btn-primary">Get In Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
