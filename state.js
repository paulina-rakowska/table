import { renderTable } from './table.js';
const state = {
  products: [],         // All products fetched from JSON
  displayedProducts: [], // Products currently being shown
  selectedCategory: 0,   // Currently selected category for filtering
  sortOrder: 'ascending',// Current sort order
  sortKey: 'index',      // Current sorting key
};

// Function to update state and re-render UI
const updateState = (key, value) => {
  state[key] = value;
  renderTable(); // This would call a function in `table.js` to update the UI
};

// Update displayed products based on current state
const setDisplayedProducts = () => {
  // Sort products
  let sortedProducts = state.products.sort((a, b) => {
    const param = state.sortKey;
    if (state.sortOrder === 'ascending') {
      return a[param] < b[param] ? -1 : a[param] > b[param] ? 1 : 0;
    } else {
      return a[param] > b[param] ? -1 : a[param] < b[param] ? 1 : 0;
    }
  });
  // Filter by category
  const categorySelect = document.querySelector('.tab-category-dropdown');
  let filterText = categorySelect.options[state.selectedCategory].innerText;
  let filteredProducts = state.selectedCategory !== 0 
    ? sortedProducts.filter(product => product.category === filterText)
    : sortedProducts;
  state.displayedProducts = filteredProducts;
};

// Apply filter and sort logic
const applyStateModification = () => {
  setDisplayedProducts();
  renderTable();
};

// Enabling module loading (if needed)
export { state, updateState, applyStateModification };