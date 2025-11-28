import React from 'react';
import '../styles/Services.css';

const Services = () => {
  return (
    <div className="services">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p className="subtitle">Join us in worship and fellowship</p>
        </div>
      </section>

      {/* Sunday Service */}
      <section className="service-detail">
        <div className="container">
          <div className="service-card-large">
            <h2>Sunday Worship Service</h2>
            <p className="service-time">Every Sunday at 10:00 AM</p>
            <p className="service-description">
              Our Sunday morning service is the heartbeat of our church. Come experience
              dynamic worship, inspiring biblical teaching, and warm fellowship. Whether
              you're a longtime believer or exploring faith for the first time, you'll
              find a welcoming atmosphere where you can encounter God's presence.
            </p>
            <div className="service-features">
              <div className="feature">
                <h4>What to Expect</h4>
                <ul>
                  <li>Contemporary worship music</li>
                  <li>Relevant, Bible-based messages</li>
                  <li>Prayer and communion</li>
                  <li>Children's ministry available</li>
                  <li>Fellowship time after service</li>
                </ul>
              </div>
              <div className="feature">
                <h4>First-Time Visitors</h4>
                <ul>
                  <li>Come as you are - casual dress is welcome</li>
                  <li>Arrive 10-15 minutes early for parking</li>
                  <li>Visit our welcome desk for information</li>
                  <li>Free coffee and refreshments</li>
                  <li>No pressure - participate at your comfort level</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Services */}
      <section className="weekly-services">
        <div className="container">
          <h2 className="section-title">Weekly Gatherings</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📖</div>
              <h3>Wednesday Bible Study</h3>
              <p className="time">7:00 PM - 8:30 PM</p>
              <p className="description">
                Dive deeper into God's Word through verse-by-verse study and discussion.
                This midweek gathering is perfect for those who want to grow in biblical
                knowledge and application. Bring your Bible and questions!
              </p>
              <div className="service-info">
                <p><strong>Location:</strong> Main Sanctuary</p>
                <p><strong>Format:</strong> Teaching and small group discussion</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon">🙏</div>
              <h3>Friday Prayer Meeting</h3>
              <p className="time">6:30 PM - 8:00 PM</p>
              <p className="description">
                Join us for a powerful time of corporate prayer and intercession. We pray
                for our community, our nation, and personal needs. Experience the presence
                of God as we come together in unified prayer.
              </p>
              <div className="service-info">
                <p><strong>Location:</strong> Prayer Chapel</p>
                <p><strong>Format:</strong> Worship, teaching on prayer, intercession</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Services */}
      <section className="special-services">
        <div className="container">
          <h2 className="section-title">Special Services & Events</h2>
          <div className="events-grid">
            <div className="event-card">
              <h3>Monthly Communion Service</h3>
              <p>First Sunday of each month during morning worship</p>
            </div>
            <div className="event-card">
              <h3>Youth Service</h3>
              <p>Friday evenings - specially designed for teens and young adults</p>
            </div>
            <div className="event-card">
              <h3>Prayer Vigil</h3>
              <p>Last Friday of each month - extended time of prayer and fasting</p>
            </div>
            <div className="event-card">
              <h3>Community Outreach</h3>
              <p>Monthly service projects and neighborhood ministry</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="location-info">
        <div className="container">
          <h2 className="section-title">Visit Us</h2>
          <div className="location-details">
            <div className="address-card">
              <h3>Our Location</h3>
              <p className="address">
                400 Edmonton Street<br />
                Winnipeg, MB R3B 2M2<br />
                Canada
              </p>
              <div className="directions">
                <h4>Directions & Parking</h4>
                <p>
                  Free parking is available in our lot and on nearby streets.
                  Our building is wheelchair accessible with elevators to all floors.
                </p>
              </div>
            </div>
            <div className="contact-card">
              <h3>Questions?</h3>
              <p>We'd love to hear from you!</p>
              <p className="contact-info">
                <strong>Phone:</strong> (204) 555-0123<br />
                <strong>Email:</strong> info@christliberation.org
              </p>
              <p className="office-hours">
                <strong>Office Hours:</strong><br />
                Monday - Friday: 9:00 AM - 4:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
