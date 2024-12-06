import { renderTable } from './table.js';
import { sortData } from './sort.js';
import { filterData } from './filter.js';
import { clearSearch } from './search.js';
import { getPagedProducts, renderPaginationButtons } from './pagination.js';

const state = {
  products: [],         // All products fetched from JSON
  displayedProducts: [], // Products currently being shown
  selectedCategory: 0,   // Currently selected category for filtering
  sortOrder: 'ascending',// Current sort order
  sortKey: 'index',      // Current sorting key
  stockQuantity: 0,
  initialPriceMin: 0.00,
  initialPriceMax: 10000.00,
  priceMin: 0.00,
  priceMax: 10000.00,
  priceRanges: ['0.00-1000.00'],
  searchQuery: '',       // Search query 
  currentPage: 1,        // Current page for pagination
  itemsPerPage: 10,       // Number of items per page in pagination
  totalPages: 1
};

// Function to update state and re-render UI
const updateState = (key, value) => {
  state[key] = value;
};

// Update displayed products based on current state
const setDisplayedProducts = () => {
  // Sort products
  let clearedProducts = null;
  clearedProducts = clearSearch();
  let sortedProducts = sortData(clearedProducts);
  // Filter by category, price or stock
  let filteredProducts = filterData(sortedProducts);
  let pagedProducts = getPagedProducts(filteredProducts);
  state.displayedProducts = pagedProducts;

  let changeTotal = filteredProducts.length != state.products.length && Math.ceil(filteredProducts.length / state.itemsPerPage) != state.totalPages ? true : false;
  console.log(filteredProducts);
  console.log(state.products.length);
  console.log(state.totalPages);
  console.log(changeTotal);
  renderPaginationButtons(filteredProducts, changeTotal);
};

// Apply filter and sort logic
const applyStateModification = () => {
  setDisplayedProducts();
  renderTable();
};

// Enabling module loading (if needed)
export { state, updateState, applyStateModification };