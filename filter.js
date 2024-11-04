import { state, updateState, applyStateModification } from './state.js';

const filterData = (sortedProducts) => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    let filterText = categorySelect.options[state.selectedCategory].innerText;
    let filteredProducts = state.selectedCategory !== 0 
      ? sortedProducts.filter(product => product.category === filterText)
      : sortedProducts;
    return filteredProducts;
}
const getCategories = () => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    const uniqueCategories = [...new Set(state.products.map(product => product.category))];
    uniqueCategories.forEach((category, index) => {
        categorySelect.add(new Option(category, index + 1));
    });

    categorySelect.addEventListener('change', (e) => {
        if(e.target.value) {
            updateState('selectedCategory', parseInt(e.target.value));
            applyStateModification();
        }
    });
}

export { getCategories, filterData };