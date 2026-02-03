import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import Image from './components/Image';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';

// User information
const firstName = "Alex"; // Change to your name or leave empty for "Hello, there!"
const userAvatar = "https://randomuser.me/api/portraits/men/32.jpg";

function App() {
  return (
    <div className="App min-vh-100 d-flex align-items-center" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      paddingTop: '2rem',
      paddingBottom: '2rem'
    }}>
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={10} xl={8}>
            {/* Main Product Card */}
            <Card className="main-card shadow-lg border-0 overflow-hidden">
              <Card.Body className="p-5">
                <Row className="g-5">
                  {/* Product Image Column */}
                  <Col md={6}>
                    <Image />
                  </Col>
                  
                  {/* Product Details Column */}
                  <Col md={6}>
                    <div className="product-details h-100 d-flex flex-column">
                      <Name />
                      <Price />
                      <Description />
                      
                      <div className="mt-auto pt-4">
                        <div className="d-grid gap-3">
                          <Button 
                            variant="primary" 
                            size="lg"
                            className="fw-bold py-3"
                          >
                            <i className="bi bi-cart-plus me-2"></i>
                            Add to Cart
                          </Button>
                          
                          <Button 
                            variant="outline-dark" 
                            size="lg"
                            className="py-3"
                          >
                            <i className="bi bi-heart me-2"></i>
                            Add to Wishlist
                          </Button>
                        </div>
                        
                        <div className="mt-4 text-center">
                          <Badge bg="light" text="dark" className="me-2 p-2">
                            <i className="bi bi-shield-check text-primary me-1"></i>
                            1-Year Warranty
                          </Badge>
                          <Badge bg="light" text="dark" className="p-2">
                            <i className="bi bi-truck text-primary me-1"></i>
                            Free Delivery
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
            
            {/* Personalized Greeting Section */}
            <div className="greeting-section mt-5">
              <Card className="border-0 shadow" style={{ 
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)'
              }}>
                <Card.Body className="p-4">
                  <Row className="align-items-center">
                    <Col xs="auto">
                      {firstName ? (
                        <>
                          <img 
                            src={userAvatar} 
                            alt="User" 
                            className="rounded-circle border border-3 border-primary"
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                          />
                        </>
                      ) : null}
                    </Col>
                    <Col>
                      <h3 className="mb-2">
                        {firstName ? `Hello, ${firstName}! 👋` : 'Hello, there!'}
                      </h3>
                      <p className="text-muted mb-0">
                        {firstName 
                          ? `Welcome back! Check out this special deal just for you, ${firstName}!`
                          : 'Welcome to our store! Sign in to see personalized recommendations.'}
                      </p>
                    </Col>
                    <Col xs="auto">
                      {firstName ? (
                        <Badge bg="info" className="p-3">
                          <i className="bi bi-star-fill me-1"></i>
                          Premium Member
                        </Badge>
                      ) : (
                        <Button variant="outline-primary">Sign In</Button>
                      )}
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </div>
            
            {/* Footer */}
            <div className="text-center mt-4">
              <small className="text-white-50">
                <i className="bi bi-laptop me-1"></i>
                Product Card-App •Harish software Devop Created with React & Bootstrap @Gomycode Nigeria
              </small>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;