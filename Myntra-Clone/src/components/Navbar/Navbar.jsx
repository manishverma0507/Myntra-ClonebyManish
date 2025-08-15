
import React, { useState } from 'react';
import { Navbar as BootstrapNavbar, Nav, NavDropdown, Container, Form, Button, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchQuery } from '../../store/slices/productsSlice';

function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const cartItems = useSelector(state => state.cart.totalItems);
  const wishlistItems = useSelector(state => state.wishlist.items.length);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(searchTerm));
    navigate('/products/all');
  };

  return (
    <BootstrapNavbar bg="white" expand="lg" fixed="top" className="shadow-sm border-bottom">
      <Container fluid>
        <BootstrapNavbar.Brand as={Link} to="/" className="text-primary fw-bold">
          Myntra
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <NavDropdown title="Men" id="men-dropdown">
              <NavDropdown.Item as={Link} to="/products/men">All Men's Wear</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/products/men">Shirts</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products/men">T-Shirts</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products/men">Jeans</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products/men">Formal Wear</NavDropdown.Item>
            </NavDropdown>
            
            <NavDropdown title="Women" id="women-dropdown">
              <NavDropdown.Item as={Link} to="/products/women">All Women's Wear</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/products/women">Dresses</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products/women">Tops</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products/women">Ethnic Wear</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products/women">Western Wear</NavDropdown.Item>
            </NavDropdown>
            
            <Nav.Link as={Link} to="/products/kids">Kids</Nav.Link>
            <Nav.Link as={Link} to="/products/accessories">Accessories</Nav.Link>
            <Nav.Link as={Link} to="/products/beauty">Beauty</Nav.Link>
          </Nav>
          
          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              placeholder="Search for products, brands and more"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '300px' }}
            />
            <Button variant="outline-primary" type="submit" className="ms-2">
              <i className="fas fa-search"></i>
            </Button>
          </Form>
          
          <Nav className="d-flex align-items-center">
            <Nav.Link as={Link} to="/wishlist" className="position-relative me-3">
              <i className="far fa-heart fa-lg"></i>
              {wishlistItems > 0 && (
                <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {wishlistItems}
                </Badge>
              )}
            </Nav.Link>
            
            <Nav.Link as={Link} to="/cart" className="position-relative">
              <i className="fas fa-shopping-bag fa-lg"></i>
              {cartItems > 0 && (
                <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {cartItems}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
