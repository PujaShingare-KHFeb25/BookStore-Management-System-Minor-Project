import React from 'react';
import { Container, Row, Col, Image, Card } from 'react-bootstrap';
import './AboutUs.css';

const teamMembers = [
  {
    name: 'Puja Shingare',
    role: 'Frontend Developer',
    description: 'Puja is a React expert who brings UI to life with elegant code and seamless user experiences.',
    image: '/Pooja.jpg',
  },
  {
    name: 'Archisha Rastogi',
    role: 'Backend Developer',
    description: 'Archisha designs scalable APIs and databases, ensuring performance and security at every layer.',
    image: '/archisha.jpg',
  },
  {
    name: 'Siddhant Singh',
    role: 'UI/UX Designer',
    description: 'Siddhant turns ideas into beautiful, intuitive designs with a strong focus on user-centered thinking.',
    image: '/siddhant.jpg',
  },
];

const About = () => {
  return (
    <section className="about-us-section py-5">
      <Container>
        {/* About Company Section */}
        <Row className="justify-content-center align-items-center mb-5" style={{ minHeight: '300px' }}>
          <Col md={6} className="d-flex justify-content-center">
            <Card className="p-4 shadow-lg animate__animated animate__fadeInRight" style={{ width: '100%', maxWidth: 500 }}>
              <Card.Body>
                <Card.Title className="display-6 fw-bold text-primary mb-3"></Card.Title>
                <Card.Text>
                Our Book Store Management System streamlines inventory, sales, and customer 
                interactions—making bookstore operations efficient, organized, and easy to manage.

                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Team Section */}
        <Row className="text-center mb-5">
          <Col>
            <h3 className="text-secondary mb-4 animate__animated animate__fadeInUp">Meet Our Team</h3>
            <Row className="justify-content-center">
              {teamMembers.map((member, idx) => (
                <Col md={4} sm={6} xs={12} className="mb-4" key={idx}>
                  <Card className={`team-card shadow-sm animate__animated animate__zoomIn animate__delay-${idx}s`}>
                    <Card.Img variant="top" src={member.image} className="team-img" />
                    <Card.Body>
                      <Card.Title className="fw-bold">{member.name}</Card.Title>
                      <Card.Subtitle className="mb-2 text-muted">{member.role}</Card.Subtitle>
                      <Card.Text>{member.description}</Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {/* Core Values Section */}
        <Row className="text-center">
          <Col>
            <h3 className="text-secondary mb-4 animate__animated animate__fadeInUp">Our Core Values</h3>
            <div className="d-flex justify-content-center flex-wrap gap-3">
              {['Innovation', 'Integrity', 'Collaboration', 'Excellence'].map((value, i) => (
                <Card
                  key={i}
                  className={`p-3 px-4 shadow-sm animate__animated animate__zoomIn animate__delay-${i}s`}
                  style={{ minWidth: '200px' }}
                >
                  <Card.Body>
                    <Card.Title className="fw-semibold">{value}</Card.Title>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
