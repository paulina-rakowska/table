import { state, updateState, applyStateModification } from './state.js';

const filterData = (sortedProducts) => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    let filterText = categorySelect.options[state.selectedCategory].innerText;
    console.log(state.stockQuantity);
    console.log(sortedProducts);
    let filteredProducts = sortedProducts.filter(product => {
          // Check category condition only if a category is selected
    const categoryMatches = state.selectedCategory === 0 || product.category === filterText;

    // Check stock condition
    const stockMatches = product.stock > state.stockQuantity;

    // Only return products that meet both conditions
    return categoryMatches && stockMatches;
    });

    return filteredProducts;
}
const addCategoryDropdown = (categorySelect) => {
    categorySelect.addEventListener('change', (e) => {
        if(e.target.value) {
            updateState('selectedCategory', parseInt(e.target.value));
            applyStateModification();
        }
    });
}
const addStockQuantityFilter = () => {
    let stockQuantityInput = document.querySelector('.stock-quantity');
    stockQuantityInput.addEventListener('change', (e) => {
        if(e.target.value) {
            updateState('stockQuantity', parseInt(e.target.value));
            applyStateModification();
        }
    });
}
const setFiltering = () => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    const uniqueCategories = [...new Set(state.products.map(product => product.category))];
    uniqueCategories.forEach((category, index) => {
        categorySelect.add(new Option(category, index + 1));
    });
    addCategoryDropdown(categorySelect);
    addStockQuantityFilter();
}

export { setFiltering, filterData };