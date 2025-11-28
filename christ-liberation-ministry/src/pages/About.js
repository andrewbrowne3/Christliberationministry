import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>About Christ Liberation Ministry</h1>
          <p className="subtitle">Our Story, Mission, and Vision</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="content-section">
        <div className="container">
          <h2 className="section-title">Our Story</h2>
          <p className="section-text">
            Christ Liberation Ministry was founded with a simple yet powerful vision: to be a
            beacon of hope and freedom in Christ for all who seek Him. Located in the heart of
            our community at 400 Edmonton Street, we have been serving families and individuals
            with the transformative message of the Gospel.
          </p>
          <p className="section-text">
            Our church was born out of a desire to create a welcoming space where people from
            all walks of life could experience the liberating power of God's love. We believe
            that everyone deserves to know the freedom that comes through a personal relationship
            with Jesus Christ.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision-section">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <h2>Our Mission</h2>
              <p>
                To proclaim the Gospel of Jesus Christ, empower believers to live in spiritual
                freedom, and make a lasting impact in our community through love, service, and
                discipleship.
              </p>
            </div>
            <div className="vision-card">
              <h2>Our Vision</h2>
              <p>
                To be a thriving, multi-generational church where individuals experience
                liberation in Christ, grow in their faith, and are equipped to transform
                their world through the power of the Holy Spirit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="content-section beliefs-section">
        <div className="container">
          <h2 className="section-title">What We Believe</h2>
          <div className="beliefs-grid">
            <div className="belief-item">
              <h3>The Bible</h3>
              <p>We believe the Bible is the inspired and authoritative Word of God</p>
            </div>
            <div className="belief-item">
              <h3>The Trinity</h3>
              <p>We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit</p>
            </div>
            <div className="belief-item">
              <h3>Salvation</h3>
              <p>We believe salvation is received through faith in Jesus Christ alone</p>
            </div>
            <div className="belief-item">
              <h3>The Church</h3>
              <p>We believe the Church is the body of Christ, called to worship and serve</p>
            </div>
            <div className="belief-item">
              <h3>Prayer</h3>
              <p>We believe in the power of prayer and the work of the Holy Spirit</p>
            </div>
            <div className="belief-item">
              <h3>Eternal Life</h3>
              <p>We believe in the resurrection of both the saved and the lost</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="content-section leadership-section">
        <div className="container">
          <h2 className="section-title">Our Leadership</h2>
          <p className="section-text">
            Our church is led by dedicated servants of God who are committed to shepherding
            our congregation with wisdom, compassion, and integrity. Our leadership team is
            devoted to prayer, teaching God's Word, and equipping believers for ministry.
          </p>
          <div className="leadership-note">
            <p>
              Our pastoral team and elders work together to ensure that Christ Liberation
              Ministry remains faithful to Scripture while meeting the spiritual needs of
              our community. We welcome you to meet our leadership team when you visit.
            </p>
          </div>
        </div>
      </section>

      {/* Why Visit Us */}
      <section className="why-visit-section">
        <div className="container">
          <h2 className="section-title">Why Visit Us?</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <h3>Biblical Teaching</h3>
              <p>Experience relevant, practical messages rooted in Scripture</p>
            </div>
            <div className="reason-card">
              <h3>Genuine Community</h3>
              <p>Connect with authentic believers who care about your journey</p>
            </div>
            <div className="reason-card">
              <h3>Vibrant Worship</h3>
              <p>Join in heartfelt worship that honors God and lifts your spirit</p>
            </div>
            <div className="reason-card">
              <h3>All Are Welcome</h3>
              <p>No matter where you are in your faith journey, you belong here</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
