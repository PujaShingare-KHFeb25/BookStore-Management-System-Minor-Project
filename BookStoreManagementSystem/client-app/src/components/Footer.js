// import React from 'react';

// const Footer = () => (
//   <footer style={{
//     position: 'fixed',
//     left: 0,
//     bottom: 0,
//     width: '100%',
//     backgroundColor: '#212529',
//     color: 'white',
//     textAlign: 'center',
//     padding: '1rem',
//     zIndex: 1000
//   }}>
//     <div style={{ marginBottom: '0.5rem' }}>
//       <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', margin: '0 10px', textDecoration: 'underline' }}>LinkedIn</a>
//       <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', margin: '0 10px', textDecoration: 'underline' }}>Facebook</a>
//       <a href="https://www.twitter.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', margin: '0 10px', textDecoration: 'underline' }}>Twitter</a>
//     </div>
//     Book Store Management System &copy; {new Date().getFullYear()}
//   </footer>
// );

// export default Footer; 

// Footer.js
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './Footer.css'; // Optional: add your custom styles

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3">
      <Container>
        <Row className="text-center text-md-start">
          <Col md={3} sm={6}>
            <h6 className="fw-bold">BookStore</h6>
            <p>© 2025</p>
          </Col>
          <Col md={3} sm={6}>
            <h6 className="fw-bold">Customers</h6>
            <ul className="list-unstyled">
              <li>Buyer</li>
              <li>Supplier</li>
            </ul>
          </Col>
          <Col md={3} sm={6}>
            <h6 className="fw-bold">Company</h6>
            <ul className="list-unstyled">
              <li>About us</li>
              <li>Careers</li>
              <li>Contact us</li>
            </ul>
          </Col>
          <Col md={3} sm={6}>
            <h6 className="fw-bold">Follow us</h6>
            <div className="d-flex gap-2 justify-content-center justify-content-md-start">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-linkedin"></i>
              <i className="bi bi-instagram"></i>
            </div>
          </Col>
        </Row>

        <hr className="bg-secondary my-4" />
        <p className="text-center mb-0">Book Store Management System © 2025</p>
      </Container>
    </footer>
  );
};

export default Footer;
