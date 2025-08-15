
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../../store/slices/cartSlice';
import { Link, useNavigate } from 'react-router-dom';

function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalAmount, totalItems } = useSelector(state => state.cart);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod'
  });
  
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
    const hasEmptyFields = requiredFields.some(field => !formData[field]);
    
    if (hasEmptyFields) {
      alert('Please fill all required fields');
      return;
    }
    
    // Simulate order placement
    setOrderPlaced(true);
    dispatch(clearCart());
    
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="warning">
          Your cart is empty. Please add items to your cart before checkout.
        </Alert>
        <Button as={Link} to="/" variant="primary">
          Continue Shopping
        </Button>
      </Container>
    );
  }

  if (orderPlaced) {
    return (
      <Container className="py-5 text-center">
        <div className="py-5">
          <i className="fas fa-check-circle fa-5x text-success mb-4"></i>
          <h2 className="text-success">Order Placed Successfully!</h2>
          <p className="text-muted mb-4">
            Thank you for your order. You will receive a confirmation email shortly.
          </p>
          <p className="text-muted">Redirecting to home page...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">Checkout</h2>
      
      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Shipping Information</h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>First Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Last Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                
                <Form.Group className="mb-3">
                  <Form.Label>Address *</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
                
                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>City *</Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>State *</Form.Label>
                      <Form.Control
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Pincode *</Form.Label>
                      <Form.Control
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
          
          <Card>
            <Card.Header>
              <h5 className="mb-0">Payment Method</h5>
            </Card.Header>
            <Card.Body>
              <Form.Check
                type="radio"
                name="paymentMethod"
                value="cod"
                label="Cash on Delivery"
                checked={formData.paymentMethod === 'cod'}
                onChange={handleInputChange}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                name="paymentMethod"
                value="card"
                label="Credit/Debit Card"
                checked={formData.paymentMethod === 'card'}
                onChange={handleInputChange}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                name="paymentMethod"
                value="upi"
                label="UPI"
                checked={formData.paymentMethod === 'upi'}
                onChange={handleInputChange}
              />
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="position-sticky" style={{ top: '120px' }}>
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {items.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="d-flex justify-content-between mb-2">
                    <div className="flex-grow-1">
                      <small className="text-muted">{item.brand}</small>
                      <br />
                      <small>{item.name} (Size: {item.selectedSize})</small>
                      <br />
                      <small>Qty: {item.quantity}</small>
                    </div>
                    <div>
                      <small>₹{item.price * item.quantity}</small>
                    </div>
                  </div>
                ))}
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span className="text-success">FREE</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Tax</span>
                <span>₹0</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total</strong>
                <strong className="price-display">₹{totalAmount}</strong>
              </div>
              
              <div className="d-grid">
                <Button variant="primary" size="lg" onClick={handleSubmit}>
                  Place Order
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CheckoutPage;
