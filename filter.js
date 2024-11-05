import { state, updateState, applyStateModification } from './state.js';

const filterData = (sortedProducts) => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    let filterText = categorySelect.options[state.selectedCategory].innerText;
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
const addPriceRangeSlider = () => {
    const rangeInput = document.querySelectorAll(".price-ranges .range"),
        priceInput = document.querySelectorAll(".price-inputs .input-number"),
        range = document.querySelector(".price-slider .price-progress");
    let priceGap = 100;
    rangeInput.forEach((input) => {
        input.addEventListener("input", (e) => {
          let minVal = parseInt(rangeInput[0].value),
            maxVal = parseInt(rangeInput[1].value);
          if (maxVal - minVal < priceGap) {      //check if dragging bullet should be disabled
            if (e.target.className.includes("range-min")) {
              rangeInput[0].value = maxVal - priceGap;   //stop left bullet as it is too close to right bullet, 100 gap allowed
            } else {
              rangeInput[1].value = minVal + priceGap;   //stop right bulllet as it is too close to left bullet, 100 gap allowed
            }
          } else {                             //no need to disable dragging bullet, continue
            priceInput[0].value = minVal;
            priceInput[1].value = maxVal;
            range.style.left = (minVal / rangeInput[0].max) * priceGap  + "%";
            range.style.right = 100 - (maxVal / rangeInput[1].max) * priceGap  + "%";
            console.log("minVal");
            console.log(minVal);
            console.log("maxVal");
            console.log(maxVal);
          }
        });
    });
    priceInput.forEach((input) => {
        input.addEventListener("input", (e) => {
          let minPrice = parseInt(priceInput[0].value),
            maxPrice = parseInt(priceInput[1].value);
      
          if (maxPrice - minPrice >= priceGap && maxPrice <= rangeInput[1].max) {
            if (e.target.className.includes("price-input-min")) {
              rangeInput[0].value = minPrice;
              range.style.left = (minPrice / rangeInput[0].max) * 100 + "%";
            } else {
              rangeInput[1].value = maxPrice;
              range.style.right = 100 - (maxPrice / rangeInput[1].max) * 100 + "%";
            }
          }
          else {
            console.log('incorrect value in input- need to be corrected');
            console.log(minPrice);
            console.log(maxPrice);
            console.log(priceGap);
            console.log(rangeInput[1].max);
          }
        });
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
    addPriceRangeSlider();
    addStockQuantityFilter();
}

export { setFiltering, filterData };