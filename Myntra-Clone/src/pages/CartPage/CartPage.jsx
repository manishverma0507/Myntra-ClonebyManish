
import React from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../../store/slices/cartSlice';

function CartPage() {
  const dispatch = useDispatch();
  const { items, totalAmount, totalItems } = useSelector(state => state.cart);

  const handleQuantityChange = (id, size, newQuantity) => {
    dispatch(updateQuantity({ id, size, quantity: newQuantity }));
  };

  const handleRemoveItem = (id, size) => {
    dispatch(removeFromCart({ id, size }));
  };

  if (items.length === 0) {
    return (
      <Container className="py-5 text-center">
        <div className="py-5">
          <i className="fas fa-shopping-bag fa-5x text-muted mb-4"></i>
          <h2>Your cart is empty</h2>
          <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
          <Button as={Link} to="/" variant="primary" size="lg">
            Start Shopping
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">Shopping Cart ({totalItems} items)</h2>
      
      <Row>
        <Col lg={8}>
          <Card>
            <Card.Body>
              {items.map((item, index) => (
                <div key={`${item.id}-${item.selectedSize}`} className="cart-item">
                  <Row className="align-items-center">
                    <Col md={2}>
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{ height: '100px', objectFit: 'cover' }}
                      />
                    </Col>
                    
                    <Col md={4}>
                      <h6 className="mb-1">{item.brand}</h6>
                      <p className="text-muted mb-1">{item.name}</p>
                      <small className="text-muted">Size: {item.selectedSize}</small>
                    </Col>
                    
                    <Col md={2}>
                      <div className="quantity-controls">
                        <button 
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item.id, item.selectedSize, item.quantity - 1)}
                        >
                          -
                        </button>
                        <input 
                          type="number" 
                          className="quantity-input"
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, item.selectedSize, parseInt(e.target.value) || 1)}
                          min="1"
                        />
                        <button 
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item.id, item.selectedSize, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <p className="price-display mb-0">₹{item.price * item.quantity}</p>
                      {item.originalPrice && (
                        <small className="text-muted text-decoration-line-through">
                          ₹{item.originalPrice * item.quantity}
                        </small>
                      )}
                    </Col>
                    
                    <Col md={2}>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleRemoveItem(item.id, item.selectedSize)}
                      >
                        <i className="fas fa-trash"></i>
                      </Button>
                    </Col>
                  </Row>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="position-sticky" style={{ top: '120px' }}>
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span className="text-success">FREE</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total</strong>
                <strong className="price-display">₹{totalAmount}</strong>
              </div>
              
              <div className="d-grid gap-2">
                <Button as={Link} to="/checkout" variant="primary" size="lg">
                  Proceed to Checkout
                </Button>
                <Button as={Link} to="/" variant="outline-primary">
                  Continue Shopping
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CartPage;
