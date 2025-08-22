import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const AppNavbar = ({ isAuthenticated, onLogout, userRole }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/signin');
  };

  return (
    <Navbar className="my-navbar" expand="lg" style={{ backgroundColor: ' #ff33ac ' }}>
      <Container>
        <Navbar.Brand as={Link} to="/">Book Store</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">ADD Book</Nav.Link>
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>
            {isAuthenticated && <Nav.Link as={Link} to="/orders">Orders</Nav.Link>}
            {isAuthenticated && userRole === 'Admin' && <Nav.Link as={Link} to="/admin">Admin</Nav.Link>}
          </Nav>
          <Nav>
            {!isAuthenticated && <Nav.Link as={Link} to="/signin">Sign In</Nav.Link>}
            {!isAuthenticated && <Nav.Link as={Link} to="/signup">Sign Up</Nav.Link>}
            {isAuthenticated && <Nav.Link as={Link} to="#" onClick={handleLogoutClick}>Logout</Nav.Link>}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar; 