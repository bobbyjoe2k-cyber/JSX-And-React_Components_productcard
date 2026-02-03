import React from 'react';
import product from '../product';
import { Card } from 'react-bootstrap';

const Image = () => {
  return (
    <Card className="product-image-card shadow-lg border-0 overflow-hidden">
      <Card.Img 
        variant="top" 
        src={product.image} 
        alt={product.name}
        className="img-fluid"
        style={{ 
          height: '350px', 
          objectFit: 'contain',
          backgroundColor: '#f8f9fa'
        }}
      />
      <Card.Body className="text-center py-3">
        <small className="text-muted">
          <i className="bi bi-zoom-in me-1"></i>
          Hover to zoom • 4.8/5 (2,347 reviews)
        </small>
      </Card.Body>
    </Card>
  );
};

export default Image;