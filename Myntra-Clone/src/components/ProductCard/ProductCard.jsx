
import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../../store/slices/wishlistSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(state => state.wishlist.items);
  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <Card className="product-card h-100 position-relative">
      <div className="product-image-container">
        <Card.Img 
          variant="top" 
          src={product.images[0]}
          style={{ height: '250px', objectFit: 'cover' }}
        />
        <Button
          variant="light"
          className="wishlist-btn"
          onClick={handleWishlistToggle}
        >
          <i className={`fa${isInWishlist ? 's' : 'r'} fa-heart text-danger`}></i>
        </Button>
        {product.discount > 0 && (
          <Badge className="discount-badge position-absolute" style={{ top: '10px', left: '10px' }}>
            {product.discount}% OFF
          </Badge>
        )}
      </div>
      
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Card.Title className="h6 text-truncate">{product.brand}</Card.Title>
          <Card.Text className="text-muted small text-truncate">{product.name}</Card.Text>
        </div>
        
        <div className="mb-2">
          <span className="price-display">₹{product.price}</span>
          {product.originalPrice && (
            <span className="original-price">₹{product.originalPrice}</span>
          )}
        </div>
        
        <div className="mb-3">
          <span className="text-warning">
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
          </span>
          <span className="text-muted ms-1">({product.reviews})</span>
        </div>
        
        <div className="mt-auto">
          <Button 
            as={Link} 
            to={`/product/${product.id}`} 
            variant="primary" 
            className="w-100"
          >
            View Details
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
