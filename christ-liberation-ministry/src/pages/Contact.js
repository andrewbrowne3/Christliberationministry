import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
      return;
    }

    // In a real application, you would send this data to a backend
    console.log('Form submitted:', formData);

    // Show success message
    setFormStatus('success');

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });

    // Clear success message after 5 seconds
    setTimeout(() => setFormStatus(''), 5000);
  };

  return (
    <div className="contact">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="subtitle">We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p className="intro-text">
                Whether you have questions about our church, want to share a prayer request,
                or simply want to say hello, we're here for you. Reach out using any of the
                methods below or fill out the contact form.
              </p>

              <div className="info-section">
                <h3>Visit Us</h3>
                <p className="address">
                  Christ Liberation Ministry<br />
                  400 Edmonton Street<br />
                  Winnipeg, MB R3B 2M2<br />
                  Canada
                </p>
              </div>

              <div className="info-section">
                <h3>Call Us</h3>
                <p>
                  <strong>Office:</strong> (204) 555-0123<br />
                  <strong>Prayer Line:</strong> (204) 555-0124
                </p>
              </div>

              <div className="info-section">
                <h3>Email Us</h3>
                <p>
                  <strong>General Inquiries:</strong><br />
                  info@christliberation.org
                </p>
                <p>
                  <strong>Prayer Requests:</strong><br />
                  prayer@christliberation.org
                </p>
              </div>

              <div className="info-section">
                <h3>Office Hours</h3>
                <p>
                  Monday - Friday<br />
                  9:00 AM - 4:00 PM
                </p>
              </div>

              <div className="info-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <p>Facebook | Instagram | YouTube | Twitter</p>
                  <p className="social-note">
                    Stay connected with us on social media for updates, inspirational
                    content, and event announcements.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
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
                    placeholder="(204) 555-0123"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="prayer">Prayer Request</option>
                    <option value="ministry">Ministry Information</option>
                    <option value="visit">Planning a Visit</option>
                    <option value="volunteer">Volunteer Opportunities</option>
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
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                {formStatus === 'success' && (
                  <div className="form-message success">
                    Thank you for your message! We'll get back to you soon.
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="form-message error">
                    Please fill in all required fields.
                  </div>
                )}

                <button type="submit" className="submit-btn">
                  Send Message
                </button>

                <p className="form-note">
                  * Required fields
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map/Directions Section */}
      <section className="directions-section">
        <div className="container">
          <h2 className="section-title">Directions & Parking</h2>
          <div className="directions-content">
            <div className="directions-text">
              <h3>How to Find Us</h3>
              <p>
                We're located in the heart of Winnipeg at 400 Edmonton Street. Our building
                is easily accessible by public transit and car.
              </p>
              <h4>Parking</h4>
              <ul>
                <li>Free parking available in our church lot</li>
                <li>Additional street parking on Edmonton Street</li>
                <li>Handicap accessible parking near the main entrance</li>
              </ul>
              <h4>Public Transit</h4>
              <ul>
                <li>Multiple bus routes stop within 2 blocks</li>
                <li>Winnipeg Transit Route information available online</li>
              </ul>
              <h4>Accessibility</h4>
              <ul>
                <li>Wheelchair accessible entrance and facilities</li>
                <li>Elevators to all floors</li>
                <li>Accessible restrooms available</li>
              </ul>
            </div>
            <div className="map-placeholder">
              <div className="map-box">
                <p>
                  <strong>Christ Liberation Ministry</strong><br />
                  400 Edmonton Street<br />
                  Winnipeg, MB R3B 2M2
                </p>
                <p className="map-note">
                  For detailed directions, search for our address in your preferred
                  navigation app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>What should I wear to church?</h4>
              <p>
                Come as you are! We welcome casual and formal attire. The most important
                thing is that you're comfortable and ready to worship.
              </p>
            </div>
            <div className="faq-item">
              <h4>Is there childcare available?</h4>
              <p>
                Yes! We have a children's ministry during Sunday services for ages 0-12.
                Our volunteers are background-checked and trained.
              </p>
            </div>
            <div className="faq-item">
              <h4>How long is the service?</h4>
              <p>
                Our Sunday service typically lasts about 90 minutes, including worship,
                teaching, and prayer time.
              </p>
            </div>
            <div className="faq-item">
              <h4>Can I get baptized?</h4>
              <p>
                Absolutely! We hold baptism services regularly. Contact us to learn more
                about baptism and schedule your special day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
