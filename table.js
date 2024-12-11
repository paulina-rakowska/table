import { state, updateState, applyStateModification } from './state.js';
import { attachSortEvents, attachMobileSortEvents } from './sort.js';
import { setFiltering, updateSlider } from './filter.js';
import { attachSearchEvents } from './search.js';
import { setTotalPages, attachPaginationEvents } from './pagination.js';

const tableOutput = document.getElementById("productData");
const tableHeaders = document.querySelectorAll(".tab-column");
const tabButtons = document.querySelectorAll('.tab-buttons .tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');

async function fetchData() {
    let response = await fetch('products.json').catch(error => console.log(error));
    const jsonData = await response.json();
    return jsonData.products; // Ensure correct data structure
}
function findMinPrice(products, maxVal) {
    const minPrice = products.reduce((min, product) => product.price < min ? product.price : min, maxVal);  
    return Math.floor(minPrice);
}
function findMaxPrice(products) {
    const maxPrice = products.reduce((max, product) => product.price > max ? product.price : max, 0);   
    return Math.ceil(maxPrice);
}
function updatePrices(minPrice, maxPrice) {
    const priceInputMin = document.querySelector(".price-input-min");
    const priceInputMax = document.querySelector(".price-input-max");
    const rangeInputMin = document.querySelector(".price-ranges .range-min");
    const rangeInputMax = document.querySelector(".price-ranges .range-max");
    if(priceInputMin && priceInputMax && rangeInputMin && rangeInputMax){
        rangeInputMin.setAttribute("step", "1");
        rangeInputMax.setAttribute("step", "1");
        priceInputMin.value = minPrice;
        priceInputMax.value = maxPrice;
        rangeInputMin.value = minPrice;
        rangeInputMax.value = maxPrice;
        rangeInputMin.setAttribute("min", minPrice);
        rangeInputMax.setAttribute("min", minPrice);
        rangeInputMin.setAttribute("max", maxPrice);
        rangeInputMax.setAttribute("max", maxPrice);
    }
}
function attachTableEvents(){
    if (tabButtons) {
        tabButtons.forEach((tabBtn, index) => {
          tabBtn.addEventListener('click', () => {
            tabButtons.forEach((btn) => btn.classList.remove('active'));
            tabPanels.forEach((panel) => panel.classList.remove('active'));
            tabBtn.classList.add('active');
            tabPanels[index].classList.add('active');
            if(tabPanels[index].classList.contains('tab-panel-slider')){
                const checkboxInputs = document.querySelectorAll('.tab-panel-checkboxes .checkbox-input');
                for (let i = 0; i < checkboxInputs.length; i++) {
                    checkboxInputs[i].checked = false;
                }
                updateState('priceRanges', [`${state.initialPriceMin}-${state.initialPriceMax}`]);
                applyStateModification();
            }
            else {
                updatePrices(state.initialPriceMin, state.initialPriceMax);
                updateState('priceMin', state.initialPriceMin);
                updateState('priceMax', state.initialPriceMax);
                updateState('priceRanges', [`${state.initialPriceMin}-${state.initialPriceMax}`]);
                updateSlider(state.initialPriceMin, state.initialPriceMax);
                applyStateModification();
            }
          });
        });
    }
}
function getRow(product) {
    const objKeys = Object.keys(product);
    let row = `<tr>`;
    objKeys.forEach(key => {
        let sortOrder = key == state.sortKey ? ' data-sort="'+state.sortOrder+'"' : '';
        row += `<td data-attr="${key}"${sortOrder}>${product[key]}</td>`;
    });
    row += `</tr>`;
    return row;
}
function renderTable() {
    let productData = '';
    state.displayedProducts.forEach(product => {
        productData += getRow(product);
    });
    tableOutput.innerHTML = productData;
}
const initialize = async () => {
    try {
        const products = await fetchData();
        const priceMax = findMaxPrice(products);
        const priceMin = findMinPrice(products, priceMax);

        updateState('products', products);
        updateState('displayedProducts', products); //at first all data will be displayed
        const pagesCount = setTotalPages(state.products, false);
        updateState("totalPages", pagesCount);
        updateState('priceMax', priceMax);
        updateState('priceMin', priceMin);
        updateState('initialPriceMax', priceMax);
        updateState('initialPriceMin', priceMin);
        updatePrices(state.priceMin, state.priceMax);
        attachTableEvents();
        attachSortEvents(); // Function from `sort.js`
        setFiltering();    // Function from `filter.js`
        attachSearchEvents();  // Function from `search.js`
        attachPaginationEvents(); // Function from `pagination.js` 
        applyStateModification();
    } catch (error) {
        console.error('Error initializing app:', error);
    }
};

// Export the renderTable function
export { tableHeaders, renderTable };

initialize();