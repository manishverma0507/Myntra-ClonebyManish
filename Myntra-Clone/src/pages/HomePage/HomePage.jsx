
import React from 'react';
import { Container, Row, Col, Card, Carousel, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../../components/ProductCard/ProductCard';
import { banners, categories } from '../../data/mockData';

function HomePage() {
  const products = useSelector(state => state.products.products);
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Banner Carousel */}
      <Carousel className="mb-5">
        {banners.map(banner => (
          <Carousel.Item key={banner.id}>
            <div 
              className="hero-banner d-flex align-items-center justify-content-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${banner.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '500px'
              }}
            >
              <div className="text-center text-white">
                <h1 className="display-4 fw-bold mb-3">{banner.title}</h1>
                <p className="fs-4 mb-4">{banner.subtitle}</p>
                <Button as={Link} to={banner.link} variant="primary" size="lg">
                  Shop Now
                </Button>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <Container>
        {/* Categories Section */}
        <Row className="mb-5">
          <Col>
            <h2 className="text-center mb-4">Shop by Category</h2>
            <Row>
              {categories.map(category => (
                <Col md={2} sm={4} xs={6} key={category.id} className="mb-4">
                  <Link to={`/products/${category.id}`} className="text-decoration-none">
                    <Card className="category-card h-100 border-0">
                      <Card.Img 
                        variant="top" 
                        src={category.image}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                      <Card.Body className="text-center">
                        <Card.Title className="text-dark">{category.name}</Card.Title>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {/* Featured Products */}
        <Row className="mb-5">
          <Col>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2>Featured Products</h2>
              <Button as={Link} to="/products/all" variant="outline-primary">
                View All
              </Button>
            </div>
            <Row>
              {featuredProducts.map(product => (
                <Col lg={3} md={4} sm={6} key={product.id} className="mb-4">
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {/* Promotional Sections */}
        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <Card className="bg-primary text-white h-100">
              <Card.Body className="d-flex flex-column justify-content-center text-center p-5">
                <h3>Summer Sale</h3>
                <p className="mb-3">Up to 70% off on summer collection</p>
                <Button as={Link} to="/products/all" variant="light">
                  Shop Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Body className="d-flex flex-column justify-content-center text-center p-5">
                <h3>New Arrivals</h3>
                <p className="mb-3">Check out the latest fashion trends</p>
                <Button as={Link} to="/products/all" variant="primary">
                  Explore
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default HomePage;
