
import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Form, Card, Badge, Offcanvas } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCategory, setFilters, setSortBy, clearFilters } from '../../store/slices/productsSlice';
import ProductCard from '../../components/ProductCard/ProductCard';

function ProductListPage() {
  const { category } = useParams();
  const dispatch = useDispatch();
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;
  
  const { filteredProducts, filters, sortBy } = useSelector(state => state.products);
  
  const brands = [...new Set(filteredProducts.map(p => p.brand))];
  const colors = [...new Set(filteredProducts.flatMap(p => p.colors))];
  const sizes = [...new Set(filteredProducts.flatMap(p => p.sizes))];

  useEffect(() => {
    dispatch(setSelectedCategory(category || 'all'));
  }, [category, dispatch]);

  const handleFilterChange = (filterType, value, checked) => {
    const currentValues = filters[filterType] || [];
    const newValues = checked 
      ? [...currentValues, value]
      : currentValues.filter(v => v !== value);
    
    dispatch(setFilters({ [filterType]: newValues }));
  };

  const handlePriceRangeChange = (min, max) => {
    dispatch(setFilters({ priceRange: [min, max] }));
  };

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const FiltersSidebar = () => (
    <div className="filter-sidebar p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Filters</h5>
        <Button variant="link" onClick={() => dispatch(clearFilters())} className="p-0">
          Clear All
        </Button>
      </div>

      {/* Price Range */}
      <Card className="mb-3">
        <Card.Header>Price Range</Card.Header>
        <Card.Body>
          <Form.Range
            min={0}
            max={10000}
            value={filters.priceRange[1]}
            onChange={(e) => handlePriceRangeChange(0, parseInt(e.target.value))}
          />
          <div className="d-flex justify-content-between">
            <span>₹0</span>
            <span>₹{filters.priceRange[1]}</span>
          </div>
        </Card.Body>
      </Card>

      {/* Brands */}
      <Card className="mb-3">
        <Card.Header>Brand</Card.Header>
        <Card.Body style={{ maxHeight: '200px', overflowY: 'auto' }}>
          {brands.map(brand => (
            <Form.Check
              key={brand}
              type="checkbox"
              label={brand}
              checked={filters.brands.includes(brand)}
              onChange={(e) => handleFilterChange('brands', brand, e.target.checked)}
            />
          ))}
        </Card.Body>
      </Card>

      {/* Colors */}
      <Card className="mb-3">
        <Card.Header>Color</Card.Header>
        <Card.Body style={{ maxHeight: '150px', overflowY: 'auto' }}>
          {colors.map(color => (
            <Form.Check
              key={color}
              type="checkbox"
              label={color}
              checked={filters.colors.includes(color)}
              onChange={(e) => handleFilterChange('colors', color, e.target.checked)}
            />
          ))}
        </Card.Body>
      </Card>

      {/* Sizes */}
      <Card className="mb-3">
        <Card.Header>Size</Card.Header>
        <Card.Body>
          <div className="d-flex flex-wrap gap-2">
            {sizes.map(size => (
              <Badge
                key={size}
                bg={filters.sizes.includes(size) ? 'primary' : 'light'}
                text={filters.sizes.includes(size) ? 'white' : 'dark'}
                style={{ cursor: 'pointer' }}
                onClick={() => handleFilterChange('sizes', size, !filters.sizes.includes(size))}
              >
                {size}
              </Badge>
            ))}
          </div>
        </Card.Body>
      </Card>

      {/* Discount */}
      <Card className="mb-3">
        <Card.Header>Discount</Card.Header>
        <Card.Body>
          {[10, 20, 30, 40, 50].map(discount => (
            <Form.Check
              key={discount}
              type="radio"
              name="discount"
              label={`${discount}% and above`}
              checked={filters.discount === discount}
              onChange={() => dispatch(setFilters({ discount }))}
            />
          ))}
        </Card.Body>
      </Card>
    </div>
  );

  return (
    <Container fluid>
      <Row>
        {/* Desktop Filters */}
        <Col lg={3} className="d-none d-lg-block">
          <FiltersSidebar />
        </Col>

        {/* Mobile Filters Offcanvas */}
        <Offcanvas show={showFilters} onHide={() => setShowFilters(false)} placement="start">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Filters</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="p-0">
            <FiltersSidebar />
          </Offcanvas.Body>
        </Offcanvas>

        {/* Products */}
        <Col lg={9}>
          <div className="p-3">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h4 className="mb-1">
                  {category === 'all' ? 'All Products' : category.charAt(0).toUpperCase() + category.slice(1)}
                </h4>
                <p className="text-muted mb-0">{filteredProducts.length} products found</p>
              </div>
              
              <div className="d-flex gap-2">
                <Button 
                  variant="outline-primary" 
                  className="d-lg-none"
                  onClick={() => setShowFilters(true)}
                >
                  <i className="fas fa-filter me-2"></i>Filters
                </Button>
                
                <Form.Select
                  value={sortBy}
                  onChange={(e) => dispatch(setSortBy(e.target.value))}
                  style={{ width: '200px' }}
                >
                  <option value="popularity">Popularity</option>
                  <option value="price_low_high">Price: Low to High</option>
                  <option value="price_high_low">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="rating">Rating</option>
                </Form.Select>
              </div>
            </div>

            {/* Products Grid */}
            <Row>
              {currentProducts.map(product => (
                <Col lg={4} md={6} sm={6} key={product.id} className="mb-4">
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <nav>
                  <ul className="pagination">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>
                    
                    {[...Array(totalPages)].map((_, index) => (
                      <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => setCurrentPage(index + 1)}
                        >
                          {index + 1}
                        </button>
                      </li>
                    ))}
                    
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductListPage;
