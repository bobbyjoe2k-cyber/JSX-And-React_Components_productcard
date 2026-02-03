import React from 'react';
import product from '../product';
import { Card } from 'react-bootstrap';

const Price = () => {
  return (
    <Card className="price-card shadow-sm border-0 mb-4">
      <Card.Body className="p-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h3 className="price-tag text-primary fw-bold">
              ${product.price.toFixed(2)}
            </h3>
            <p className="text-muted mb-0">Free shipping & returns</p>
          </div>
          <div className="text-end">
            <p className="text-success mb-0 fw-semibold">
              <i className="bi bi-arrow-down-short"></i> Save $200
            </p>
            <small className="text-muted">Limited time offer</small>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Price;