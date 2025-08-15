
import { createSlice } from '@reduxjs/toolkit';
import { mockProducts } from '../../data/mockData';

const initialState = {
  products: mockProducts,
  filteredProducts: mockProducts,
  selectedCategory: 'all',
  filters: {
    priceRange: [0, 10000],
    brands: [],
    colors: [],
    sizes: [],
    discount: 0,
  },
  sortBy: 'popularity',
  searchQuery: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredProducts = filterProducts(state);
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredProducts = filterProducts(state);
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      state.filteredProducts = sortProducts(state.filteredProducts, action.payload);
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.filteredProducts = filterProducts(state);
    },
    clearFilters: (state) => {
      state.filters = {
        priceRange: [0, 10000],
        brands: [],
        colors: [],
        sizes: [],
        discount: 0,
      };
      state.filteredProducts = filterProducts(state);
    },
  },
});

function filterProducts(state) {
  let filtered = state.products;

  // Filter by category
  if (state.selectedCategory !== 'all') {
    filtered = filtered.filter(product => product.category === state.selectedCategory);
  }

  // Filter by search query
  if (state.searchQuery) {
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  }

  // Filter by price range
  filtered = filtered.filter(product => 
    product.price >= state.filters.priceRange[0] && 
    product.price <= state.filters.priceRange[1]
  );

  // Filter by brands
  if (state.filters.brands.length > 0) {
    filtered = filtered.filter(product => 
      state.filters.brands.includes(product.brand)
    );
  }

  // Filter by colors
  if (state.filters.colors.length > 0) {
    filtered = filtered.filter(product => 
      product.colors.some(color => state.filters.colors.includes(color))
    );
  }

  // Filter by sizes
  if (state.filters.sizes.length > 0) {
    filtered = filtered.filter(product => 
      product.sizes.some(size => state.filters.sizes.includes(size))
    );
  }

  // Filter by discount
  if (state.filters.discount > 0) {
    filtered = filtered.filter(product => product.discount >= state.filters.discount);
  }

  return sortProducts(filtered, state.sortBy);
}

function sortProducts(products, sortBy) {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price_low_high':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price_high_low':
      return sorted.sort((a, b) => b.price - a.price);
    case 'newest':
      return sorted.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'popularity':
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity);
  }
}

export const {
  setSelectedCategory,
  setFilters,
  setSortBy,
  setSearchQuery,
  clearFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
