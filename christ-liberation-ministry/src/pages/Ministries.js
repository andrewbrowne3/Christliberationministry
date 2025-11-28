import React from 'react';
import '../styles/Ministries.css';

const Ministries = () => {
  return (
    <div className="ministries">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Ministries</h1>
          <p className="subtitle">Serving God and our community together</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro-section">
        <div className="container">
          <p className="intro-text">
            At Christ Liberation Ministry, we believe that everyone has been uniquely gifted
            by God to serve and make a difference. Our various ministries provide opportunities
            for spiritual growth, fellowship, and service. Find where you belong!
          </p>
        </div>
      </section>

      {/* Age-Based Ministries */}
      <section className="ministry-category">
        <div className="container">
          <h2 className="category-title">Age-Based Ministries</h2>
          <div className="ministries-grid">
            <div className="ministry-card">
              <h3>Children's Ministry</h3>
              <p className="age-group">Ages 0-12</p>
              <p className="description">
                We provide a safe, engaging environment where children can learn about Jesus
                through age-appropriate lessons, worship, games, and activities. Our dedicated
                volunteers are passionate about nurturing young hearts in faith.
              </p>
              <div className="ministry-details">
                <p><strong>When:</strong> Sunday mornings during service</p>
                <p><strong>Activities:</strong> Bible stories, crafts, music, games</p>
              </div>
            </div>

            <div className="ministry-card">
              <h3>Youth Ministry</h3>
              <p className="age-group">Ages 13-18</p>
              <p className="description">
                A dynamic space for teenagers to grow in faith, build authentic friendships,
                and discover their purpose. We tackle real-life issues with biblical truth
                through engaging teaching, worship, and fellowship.
              </p>
              <div className="ministry-details">
                <p><strong>When:</strong> Friday evenings, 7:00 PM</p>
                <p><strong>Activities:</strong> Worship, teaching, games, outreach</p>
              </div>
            </div>

            <div className="ministry-card">
              <h3>Young Adults</h3>
              <p className="age-group">Ages 19-35</p>
              <p className="description">
                Navigate life's transitions with fellow young adults who share your faith.
                We focus on building community, spiritual development, and applying biblical
                principles to career, relationships, and life decisions.
              </p>
              <div className="ministry-details">
                <p><strong>When:</strong> 2nd & 4th Saturdays, 6:00 PM</p>
                <p><strong>Activities:</strong> Bible study, social events, service projects</p>
              </div>
            </div>

            <div className="ministry-card">
              <h3>Seniors Ministry</h3>
              <p className="age-group">Ages 55+</p>
              <p className="description">
                A vibrant community for our senior members to fellowship, grow in faith,
                and share their wisdom with younger generations. Enjoy Bible study, prayer,
                social activities, and opportunities to mentor others.
              </p>
              <div className="ministry-details">
                <p><strong>When:</strong> 1st & 3rd Thursdays, 2:00 PM</p>
                <p><strong>Activities:</strong> Teaching, fellowship, outings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spiritual Growth Ministries */}
      <section className="ministry-category alt-bg">
        <div className="container">
          <h2 className="category-title">Spiritual Growth</h2>
          <div className="ministries-grid">
            <div className="ministry-card">
              <h3>Prayer Ministry</h3>
              <p className="description">
                Experience the power of corporate prayer. Our prayer team intercedes for
                church members, community needs, and global concerns. Join us for weekly
                prayer meetings and special prayer vigils.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Worship Ministry</h3>
              <p className="description">
                Use your musical gifts to lead others in worshiping God. We welcome singers,
                musicians, and technical volunteers who want to serve in creating an
                atmosphere of authentic worship.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Bible Study Groups</h3>
              <p className="description">
                Small group Bible studies meet throughout the week, providing intimate
                settings for deeper study, discussion, and accountability. Find a group
                that fits your schedule and interests.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Discipleship Program</h3>
              <p className="description">
                One-on-one mentoring for those seeking to grow deeper in their faith.
                Experienced believers walk alongside newer Christians, providing guidance,
                encouragement, and biblical foundation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Outreach Ministries */}
      <section className="ministry-category">
        <div className="container">
          <h2 className="category-title">Community Outreach</h2>
          <div className="ministries-grid">
            <div className="ministry-card">
              <h3>Food Ministry</h3>
              <p className="description">
                We partner with local food banks and provide meals for families in need.
                Monthly food distributions and special holiday meal programs serve our
                neighbors with dignity and love.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Street Ministry</h3>
              <p className="description">
                Reaching the homeless and marginalized in our city with food, clothing,
                prayer, and the Gospel. Join us as we bring Christ's love to those who
                need it most.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Prison Ministry</h3>
              <p className="description">
                Sharing hope and transformation with incarcerated individuals through
                regular visits, Bible studies, and support for inmates and their families.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Missions Support</h3>
              <p className="description">
                Supporting missionaries worldwide through prayer, financial support, and
                short-term mission trips. Be part of spreading the Gospel globally while
                serving locally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Ministries */}
      <section className="ministry-category alt-bg">
        <div className="container">
          <h2 className="category-title">Care & Support</h2>
          <div className="ministries-grid">
            <div className="ministry-card">
              <h3>Counseling Ministry</h3>
              <p className="description">
                Confidential biblical counseling for individuals, couples, and families
                facing life challenges. Our trained counselors provide godly wisdom and
                support.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Marriage Ministry</h3>
              <p className="description">
                Strengthen your marriage through our workshops, date night events, and
                marriage enrichment programs. We're committed to helping couples build
                Christ-centered relationships.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Recovery Ministry</h3>
              <p className="description">
                A safe place for those struggling with addiction, habits, or hurts to find
                freedom through Christ. Experience healing and support in a judgment-free
                environment.
              </p>
            </div>

            <div className="ministry-card">
              <h3>Hospitality Team</h3>
              <p className="description">
                Creating a welcoming atmosphere for all who enter our doors. From greeting
                guests to coordinating fellowship events, this team ensures everyone feels
                at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="get-involved">
        <div className="container">
          <h2>Ready to Get Involved?</h2>
          <p>
            God has a place for you in ministry! Whether you're looking to serve, grow,
            or connect with others, we'd love to help you find where you fit.
          </p>
          <div className="involvement-options">
            <div className="option">
              <h4>Visit a Ministry</h4>
              <p>Attend a meeting or event to see if it's right for you</p>
            </div>
            <div className="option">
              <h4>Speak with a Leader</h4>
              <p>Connect with ministry leaders to learn more</p>
            </div>
            <div className="option">
              <h4>Join a Team</h4>
              <p>Fill out a volunteer form and start serving</p>
            </div>
          </div>
          <p className="contact-cta">
            Have questions about our ministries? <a href="/contact">Contact us</a> today!
          </p>
        </div>
      </section>
    </div>
  );
};

export default Ministries;
