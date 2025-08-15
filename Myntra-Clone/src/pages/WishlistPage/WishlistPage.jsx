
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../../components/ProductCard/ProductCard';

function WishlistPage() {
  const wishlistItems = useSelector(state => state.wishlist.items);

  if (wishlistItems.length === 0) {
    return (
      <Container className="py-5 text-center">
        <div className="py-5">
          <i className="fas fa-heart fa-5x text-muted mb-4"></i>
          <h2>Your wishlist is empty</h2>
          <p className="text-muted mb-4">Save your favorite items to your wishlist.</p>
          <Button as={Link} to="/" variant="primary" size="lg">
            Start Shopping
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">My Wishlist ({wishlistItems.length} items)</h2>
      
      <Row>
        {wishlistItems.map(product => (
          <Col lg={3} md={4} sm={6} key={product.id} className="mb-4">
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default WishlistPage;
