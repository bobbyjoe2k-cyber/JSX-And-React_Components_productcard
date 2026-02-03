import React from 'react';
import product from '../product';
import { Badge } from 'react-bootstrap';

const Name = () => {
  return (
    <div className="product-name">
      <h1 className="display-5 fw-bold mb-2">{product.name}</h1>
      <Badge bg="success" className="mb-3">Bestseller</Badge>
    </div>
  );
};

export default Name;