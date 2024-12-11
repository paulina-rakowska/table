import { state, updateState, applyStateModification } from './state.js';
import { getSearchMatch } from './search.js';

const rangeInput = document.querySelectorAll(".price-ranges .range"),
priceInput = document.querySelectorAll(".price-inputs .input-number"),
range = document.querySelector(".price-slider .price-progress");
let priceGap = 0.00;

const getCategories = () => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    const uniqueCategories = [...new Set(state.products.map(product => product.category))];
    uniqueCategories.forEach((category, index) => {
        categorySelect.add(new Option(category, index + 1));
    });
    addCategoryDropdown(categorySelect);
}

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

  if (maxPrice - minPrice >= priceGap && maxPrice <= rangeInput[1].max && minPrice >= rangeInput[0].min) {
    if (e.target.className.includes("price-input-min")) {
      rangeInput[0].value = minPrice;
      range.style.left = (minPrice / Number(rangeInput[0].max)) * 100 + "%";
    } else {
      rangeInput[1].value = maxPrice;
      range.style.right = 100 - (maxPrice / Number(rangeInput[1].max)) * 100 + "%";
    }
  }
  else {       //incorrect value of input number price min or max
    if(e.target === priceInput[0]) {
        minPrice = (minPrice < rangeInput[0].min) ? rangeInput[0].min : maxPrice - priceGap;
        priceInput[0].value = rangeInput[0].value = minPrice;  //wrong minprice, correct it
        range.style.left = (minPrice / rangeInput[0].max) * 100 + "%";
    }
    if(e.target === priceInput[1]) {
        maxPrice = (maxPrice > rangeInput[1].max ) ? rangeInput[1].max : minPrice + priceGap;
        priceInput[1].value = rangeInput[1].value = maxPrice;  //wrong maxprice, correct it
        range.style.right = 100 - (priceInput[1].value / rangeInput[1].max) * 100 + "%";
    }
  }
  updateState('priceMin', minPrice);
  updateState('priceMax', maxPrice);
  updateState('currentPage', 1);
  applyStateModification();
}
function generatePriceRanges(priceMin, priceMax, numRanges = 4) {
    const step = (priceMax - priceMin) / numRanges;
    const rangeValues = [];

    for (let i = 1; i < numRanges; i++) {
        rangeValues.push(Math.round(priceMin + i * step));
    }

    return rangeValues;
}
function createCheckboxes(rangeValues) {
    let checkboxesHtml = '';
    const checkboxesPanel = document.querySelector('.tab-panel-checkboxes .tab-panel-checkboxes-content');
    for(const [index, rangeValue] of rangeValues.entries()){
        let checkboxLabel = '',
        checkboxValue;
        if(index === 0) {
            checkboxLabel = `Below ${rangeValue}$`;   //first item
            checkboxValue = `<${rangeValue}`;
        }
        else {
            checkboxLabel = `${rangeValues[index-1]}$ - ${rangeValues[index]}$`; 
            checkboxValue = `${rangeValues[index-1]}-${rangeValues[index]}`;
        }
        
        checkboxesHtml += `<div class="checkbox-item">
                            <input type="checkbox" class="checkbox-input" value="${checkboxValue}" name="range${index}"/>
                            <label>${checkboxLabel}</label>
                            </div>`;
    }
    let lastIndex = rangeValues.length > 0 ? rangeValues.length-1 : 0;
    if(lastIndex > 0) checkboxesHtml += `<div class="checkbox-item">
                            <input type="checkbox" class="checkbox-input" value=">${rangeValues[lastIndex]}" name="range${lastIndex}"/>
                            <label>Above ${rangeValues[lastIndex]}$</label>
                            </div>`;  //last item
    checkboxesPanel.insertAdjacentHTML('afterbegin', checkboxesHtml);
    const checkboxInput = document.querySelectorAll('.tab-panel-checkboxes .checkbox-input');
    checkboxInput.forEach((checkbox) => {
        checkbox.addEventListener('change', function(e) {
            let checkboxesChecked = document.querySelectorAll('.tab-panel-checkboxes .checkbox-input:checked');
            let checked = [...checkboxesChecked].map(c => c.value);
            updateState('priceRanges', checked);
            updateState('currentPage', 1);
            applyStateModification();
        });
    });
}
function updateSlider(minPrice, maxPrice) {          //update progressbar taking input type number values\
    range.style.left = (minPrice / Number(rangeInput[0].max)) * 100 + "0%";
    range.style.right = 100 - (maxPrice / Number(rangeInput[1].max)) * 100 + "%";
}
function getPriceRanges(product) {
    let priceRanges = [];
    state.priceRanges.forEach((priceRange) => {
        let priceMin, priceMax;
        if(priceRange.includes('-')) {
            let range = priceRange.split('-');
            priceMin = parseInt(range[0]);
            priceMax = parseInt(range[1]);
            let isInRange = (product.price > priceMin && product.price < priceMax) || (product.price == priceMin || product.price == priceMax)
            priceRanges.push(isInRange);
        }
        else if(priceRange.includes('<')) {
            priceMax = parseInt(priceRange.substring(1));
            let isInRange = product.price <= priceMax;
            priceRanges.push(isInRange);
        }
        else if(priceRange.includes('>')) {
            priceMin = parseInt(priceRange.substring(1));
            let isInRange = product.price >= priceMin;
            priceRanges.push(isInRange);
        }
    });
    return priceRanges;
}
const filterData = (sortedProducts) => {
    const categorySelect = document.querySelector('.tab-category-dropdown');
    let filterText = categorySelect.options[state.selectedCategory].innerText;
    let tabSlider = document.querySelector('.tab-button-slider');
    let filteredProducts = sortedProducts.filter(product => {
          // Check category condition only if a category is selected
    const categoryMatches = state.selectedCategory === 0 || product.category === filterText;

    // Check stock condition
    const stockMatches = product.stock > state.stockQuantity;

    // Check price range condition
    const priceRange1Matches = (product.price > state.priceMin && product.price < state.priceMax) || (product.price == state.priceMin || product.price == state.priceMax);

    let priceRanges = getPriceRanges(product);

    if(priceRanges.length === 0) priceRanges = [true]; //if no checkbox is check show all products
    const priceRange2Matches = priceRanges.some(Boolean);  //logical OR on all ranges
    //Check which price tab is active
    const priceRangesMatches = tabSlider.classList.contains('active') ? priceRange1Matches : priceRange2Matches;
    let searchMatches = true;
    let searched = getSearchMatch(product);
    searchMatches = searched.matched.length > 0;
    // Only return products that meet all conditions
    return categoryMatches && stockMatches && priceRangesMatches && searchMatches;
    });

    return filteredProducts;
}
const addCategoryDropdown = (categorySelect) => {
    categorySelect.addEventListener('change', (e) => {
        if(e.target.value) {
            updateState('selectedCategory', parseInt(e.target.value));
            updateState('currentPage', 1);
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
          updateState('currentPage', 1);
          applyStateModification();
        });
    });
    priceInput.forEach((input) => {
        input.addEventListener("input", debouncedInputNumberHandler);
    });
    let priceRanges = generatePriceRanges(state.priceMin, state.priceMax, 4); //prepare 4 price ranges
    createCheckboxes(priceRanges);
}
const addStockQuantityFilter = () => {
    let stockQuantityInput = document.querySelector('.stock-quantity');
    stockQuantityInput.addEventListener('change', (e) => {
        if(e.target.value) {
            updateState('stockQuantity', parseInt(e.target.value));
            updateState('currentPage', 1);
            applyStateModification();
        }
    });
}
const setFiltering = () => {
    getCategories();
    addPriceRangeSelection();
    addStockQuantityFilter();
}

export { updateSlider, setFiltering, filterData };