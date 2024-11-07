import { state, updateState, applyStateModification } from './state.js';
import { attachSortEvents } from './sort.js';
import { setFiltering } from './filter.js';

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
function updatePrices() {
    const priceInputMin = document.querySelector(".price-input-min");
    const priceInputMax = document.querySelector(".price-input-max");
    const rangeInputMin = document.querySelector(".price-ranges .range-min");
    const rangeInputMax = document.querySelector(".price-ranges .range-max");
    if(priceInputMin && priceInputMax && rangeInputMin && rangeInputMax){
        console.log(state.priceMin);
        console.log(state.priceMax);
        rangeInputMin.setAttribute("step", "1");
        rangeInputMax.setAttribute("step", "1");
        priceInputMin.value = state.priceMin;
        priceInputMax.value = state.priceMax;
        rangeInputMin.value = state.priceMin;
        rangeInputMax.value = state.priceMax;
        rangeInputMin.setAttribute("min", state.priceMin);
        rangeInputMax.setAttribute("min", state.priceMin);
        rangeInputMin.setAttribute("max", state.priceMax);
        rangeInputMax.setAttribute("max", state.priceMax);
        console.log(priceInputMin.value);
        console.log(priceInputMax.value);
        console.log(rangeInputMin.value);
        console.log(rangeInputMax.value);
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
          });
        });
    }
}
function getRow(product) {
    const objKeys = Object.keys(product);
    let row = `<tr>`;
    objKeys.forEach(key => {
        row += `<td data-attr="${key}">${product[key]}</td>`;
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
        console.log(priceMin, priceMax);

        updateState('products', products);
        updateState('displayedProducts', products); //at first all data will be displayed
        updateState('priceMax', priceMax);
        updateState('priceMin', priceMin);
        updatePrices();
        applyStateModification();
        attachTableEvents();
        attachSortEvents(); // Function from `sort.js`
        setFiltering();    // Function from `filter.js`
    } catch (error) {
        console.error('Error initializing app:', error);
    }
};

// Export the renderTable function
export { tableHeaders, renderTable };

initialize();