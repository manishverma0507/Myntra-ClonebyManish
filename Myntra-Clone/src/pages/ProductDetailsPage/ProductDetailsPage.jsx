
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Alert } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../../store/slices/wishlistSlice';

function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showAlert, setShowAlert] = useState(false);
  
  const products = useSelector(state => state.products.products);
  const wishlistItems = useSelector(state => state.wishlist.items);
  
  const product = products.find(p => p.id === parseInt(id));
  const isInWishlist = wishlistItems.some(item => item.id === product?.id);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] || '');
  }, [product]);

  if (!product) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Product not found!</Alert>
        <Button as={Link} to="/" variant="primary">Go to Home</Button>
      </Container>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    
    dispatch(addToCart({
      product,
      size: selectedSize,
      quantity
    }));
    
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <Container className="py-4">
      {showAlert && (
        <Alert variant="success" className="position-fixed" style={{ top: '100px', right: '20px', zIndex: 1000 }}>
          Product added to cart successfully!
        </Alert>
      )}
      
      <Row>
        {/* Product Images */}
        <Col lg={6}>
          <div className="position-sticky" style={{ top: '120px' }}>
            {/* Main Image */}
            <Card className="mb-3">
              <div className="zoom-container">
                <Card.Img
                  src={product.images[selectedImage]}
                  style={{ height: '500px', objectFit: 'cover', cursor: 'zoom-in' }}
                />
              </div>
            </Card>
            
            {/* Thumbnail Images */}
            <Row>
              {product.images.map((image, index) => (
                <Col xs={4} key={index}>
                  <Card 
                    className={`mb-2 ${selectedImage === index ? 'border-primary' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedImage(index)}
                  >
                    <Card.Img 
                      src={image}
                      style={{ height: '100px', objectFit: 'cover' }}
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </Col>

        {/* Product Details */}
        <Col lg={6}>
          <div className="ps-lg-4">
            <h1 className="h3 mb-2">{product.name}</h1>
            <h2 className="h5 text-muted mb-3">{product.brand}</h2>
            
            {/* Rating */}
            <div className="mb-3">
              <span className="text-warning me-2">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
              </span>
              <span className="text-muted">({product.reviews} reviews)</span>
            </div>
            
            {/* Price */}
            <div className="mb-4">
              <span className="price-display h4">₹{product.price}</span>
              {product.originalPrice && (
                <span className="original-price h5">₹{product.originalPrice}</span>
              )}
              {product.discount > 0 && (
                <Badge bg="success" className="ms-2">{product.discount}% OFF</Badge>
              )}
            </div>
            
            {/* Colors */}
            <div className="mb-3">
              <h6>Available Colors:</h6>
              <div className="d-flex gap-2">
                {product.colors.map(color => (
                  <Badge key={color} bg="light" text="dark" className="p-2">
                    {color}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Size Selection */}
            <div className="mb-4">
              <h6>Select Size:</h6>
              <div className="d-flex gap-2 flex-wrap">
                {product.sizes.map(size => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'primary' : 'outline-primary'}
                    size="sm"
                    onClick={() => setSelectedSize(size)}
                    style={{ minWidth: '50px' }}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Quantity */}
            <div className="mb-4">
              <h6>Quantity:</h6>
              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <input 
                  type="number" 
                  className="quantity-input"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                />
                <button 
                  className="quantity-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="d-grid gap-2 mb-4">
              <Button 
                variant="primary" 
                size="lg"
                onClick={handleAddToCart}
                disabled={!selectedSize}
              >
                <i className="fas fa-shopping-bag me-2"></i>
                Add to Cart
              </Button>
              
              <Button 
                variant={isInWishlist ? 'danger' : 'outline-danger'}
                size="lg"
                onClick={handleWishlistToggle}
              >
                <i className={`fa${isInWishlist ? 's' : 'r'} fa-heart me-2`}></i>
                {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
            </div>
            
            {/* Product Description */}
            <Card>
              <Card.Header>
                <h6 className="mb-0">Product Details</h6>
              </Card.Header>
              <Card.Body>
                <p className="mb-0">{product.description}</p>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetailsPage;
