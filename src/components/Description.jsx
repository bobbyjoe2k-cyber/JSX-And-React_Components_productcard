import React from 'react';
import product from '../product';
import { ListGroup } from 'react-bootstrap';

const Description = () => {
  const features = [
    "M3 Pro or M3 Max chip for extreme performance",
    "16-inch Liquid Retina XDR display",
    "Up to 22 hours of battery life",
    "12-core CPU, 18-core GPU",
    "18GB unified memory",
    "512GB SSD storage"
  ];

  return (
    <div className="product-description">
      <p className="lead mb-4">{product.description}</p>
      
      <h5 className="mb-3">Key Features:</h5>
      <ListGroup variant="flush" className="mb-4">
        {features.map((feature, index) => (
          <ListGroup.Item key={index} className="border-0 py-2">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            {feature}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default Description;