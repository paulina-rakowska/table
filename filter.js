import { state, updateState, applyStateModification } from './state.js';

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

export { getCategories };