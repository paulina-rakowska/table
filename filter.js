import { state, updateState, applyStateModification } from './state.js';

const rangeInput = document.querySelectorAll(".price-ranges .range"),
priceInput = document.querySelectorAll(".price-inputs .input-number"),
range = document.querySelector(".price-slider .price-progress"),
tabButtons = document.querySelectorAll('.tab-buttons .tab-button'),
tabPanels = document.querySelectorAll('.tab-panel');
let priceGap = 100.00;

const debounce = (func, timeout = 500) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}
const handleInputNumber = (e) => {
  let minPrice = Number(priceInput[0].value),
    maxPrice = Number(priceInput[1].value);
    console.log(maxPrice <= rangeInput[1].max);
  if (maxPrice - minPrice >= priceGap && maxPrice <= rangeInput[1].max && minPrice >= rangeInput[0].min) {
    if (e.target.className.includes("price-input-min")) {
      rangeInput[0].value = minPrice;
      range.style.left = (minPrice / rangeInput[0].max) * 100 + "%";
    } else {
      rangeInput[1].value = maxPrice;
      range.style.right = 100 - (maxPrice / rangeInput[1].max) * 100 + "%";
    }
  }
  else {       //incorrect value of input number price min or max
    if(e.target === priceInput[0]) {
        console.log("wrong min price");
        minPrice = (minPrice < rangeInput[0].min) ? rangeInput[0].min : maxPrice - priceGap;
        priceInput[0].value = rangeInput[0].value = minPrice;  //wrong minprice, correct it
        range.style.left = (minPrice / rangeInput[0].max) * 100 + "%";
    }
    if(e.target === priceInput[1]) {
        console.log("wrong max price");
        maxPrice = (maxPrice > rangeInput[1].max ) ? rangeInput[1].max : minPrice + priceGap;
        priceInput[1].value = rangeInput[1].value = maxPrice;  //wrong maxprice, correct it
        range.style.right = 100 - (priceInput[1].value / rangeInput[1].max) * 100 + "%";
    }
  }
  updateState('priceMin', minPrice);
  updateState('priceMax', maxPrice);
  applyStateModification();
}

const filterData = (sortedProducts) => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    let filterText = categorySelect.options[state.selectedCategory].innerText;
    let filteredProducts = sortedProducts.filter(product => {
          // Check category condition only if a category is selected
    const categoryMatches = state.selectedCategory === 0 || product.category === filterText;

    // Check stock condition
    const stockMatches = product.stock > state.stockQuantity;

    const priceRangeMatches = (product.price > state.priceMin && product.price < state.priceMax) || (product.price == state.priceMin || product.price == state.priceMax);

    // Only return products that meet all conditions
    return categoryMatches && stockMatches && priceRangeMatches;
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
const debouncedInputNumberHandler = debounce(handleInputNumber, 500);
const addPriceRangeSelection = () => {
    rangeInput.forEach((input) => {
        input.addEventListener("input", (e) => {
          let minVal = Number(rangeInput[0].value),
            maxVal = Number(rangeInput[1].value);
          if (maxVal - minVal < priceGap) {      //check if dragging bullet should be disabled
            if (e.target.className.includes("range-min")) {
              minVal = Number(maxVal - priceGap),
              rangeInput[0].value = priceInput[0].value = minVal;   //stop left bullet as it is too close to right bullet, 100 gap allowed
              range.style.left = (minVal / rangeInput[0].max) * priceGap  + "%";
            } else {
              maxVal = Number(minVal + priceGap);
              rangeInput[1].value = priceInput[1].value = maxVal;   //stop right bulllet as it is too close to left bullet, 100 gap allowed
              range.style.right = 100 - (maxVal / rangeInput[1].max) * priceGap  + "%";
            }
          } else {                             //no need to disable dragging bullet, continue
            priceInput[0].value = minVal;
            priceInput[1].value = maxVal;
            range.style.left = (minVal / rangeInput[0].max) * 100  + "%";
            range.style.right = 100 - (maxVal / rangeInput[1].max) * 100  + "%";
          }
          updateState('priceMin', minVal);
          updateState('priceMax', maxVal);
          applyStateModification();
        });
    });
    priceInput.forEach((input) => {
        input.addEventListener("input", debouncedInputNumberHandler);
    });
    if (tabButtons) {
        tabButtons.forEach((tabBtn, index) => {
          tabBtn.addEventListener('click', () => {
            tabButtons.forEach((btn) => btn.classList.remove('active'));
            tabPanels.forEach((panel) => panel.classList.remove('active'));
            tabBtn.classList.add('active');
            tabPanels[index].classList.add('active');
          });
        });
    }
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
    addPriceRangeSelection();
    addStockQuantityFilter();
}

export { setFiltering, filterData };