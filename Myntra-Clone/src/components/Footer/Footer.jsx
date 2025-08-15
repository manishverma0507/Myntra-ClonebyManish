
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container>
        <Row>
          <Col md={3}>
            <h5 className="text-primary mb-3">MYNTRA</h5>
            <p className="text-muted">
              Your one-stop destination for the latest fashion trends, 
              accessories, and beauty products.
            </p>
            <div className="social-links">
              <a href="#" className="text-light me-3"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-light me-3"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-light me-3"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-light me-3"><i className="fab fa-youtube"></i></a>
            </div>
          </Col>
          
          <Col md={2}>
            <h6 className="mb-3">ONLINE SHOPPING</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Men</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Women</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Kids</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Home & Living</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Beauty</a></li>
            </ul>
          </Col>
          
          <Col md={2}>
            <h6 className="mb-3">CUSTOMER POLICIES</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Contact Us</a></li>
              <li><a href="#" className="text-muted text-decoration-none">FAQ</a></li>
              <li><a href="#" className="text-muted text-decoration-none">T&C</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Terms Of Use</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Track Orders</a></li>
            </ul>
          </Col>
          
          <Col md={2}>
            <h6 className="mb-3">USEFUL LINKS</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Blog</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Site Map</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Corporate Information</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Whitehat</a></li>
            </ul>
          </Col>
          
          <Col md={3}>
            <h6 className="mb-3">EXPERIENCE MYNTRA APP ON MOBILE</h6>
            <div className="d-flex gap-2 mb-3">
              <img src="https://constant.myntassets.com/web/assets/img/80cc455a-92d2-4b5c-a038-7da0d92af33f1539674178924-google_play.png" 
                   alt="Google Play" height="40" />
              <img src="https://constant.myntassets.com/web/assets/img/bc5e11ad-0250-420a-ac71-115a57ca35d51539674178941-apple_store.png" 
                   alt="App Store" height="40" />
            </div>
            <h6 className="mb-3">KEEP IN TOUCH</h6>
            <p className="text-muted">Get updates on new arrivals, sales, and exclusive offers.</p>
          </Col>
        </Row>
        
        <hr className="my-4" />
        
        <Row>
          <Col md={6}>
            <p className="text-muted mb-0">© 2024 Myntra Clone. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="text-muted mb-0">
              <span className="me-3">Privacy Policy</span>
              <span className="me-3">Terms of Service</span>
              <span>Cookie Policy</span>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
