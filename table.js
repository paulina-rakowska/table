import { state, updateState, applyStateModification } from './state.js';
import { attachSortEvents } from './sort.js';
import { setFiltering } from './filter.js';

const tableOutput = document.getElementById("productData");
const tableHeaders = document.querySelectorAll(".tab-column");

async function fetchData() {
    let response = await fetch('products.json').catch(error => console.log(error));
    const jsonData = await response.json();
    return jsonData.products; // Ensure correct data structure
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
function findMaxPrice(products) {
    const maxPrice = products.reduce((max, product) => product.price > max ? product.price : max, 0);   
    return Math.round(maxPrice);
}
function updatePriceMax() {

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
        updateState('products', products);
        updateState('displayedProducts', products); //at first all data will be displayed
        const priceMax = findMaxPrice(products);
        updateState('priceMax', priceMax);
        updatePriceMax();
        applyStateModification();
        attachSortEvents(); // Function from `sort.js`
        setFiltering();    // Function from `filter.js`
    } catch (error) {
        console.error('Error initializing app:', error);
    }
};

// Export the renderTable function
export { tableHeaders, renderTable };

initialize();