const tableOutput = document.getElementById("productData");
const tableHeaders = document.querySelectorAll(".tab-column");
let allSortedData = null;
let tableProducts = null;

async function fetchData() {
    let response = await fetch('products.json').catch((error) => {
        return console.log(error);
    });
    const jsonData = await response.json();
    const products = await jsonData.products;
    return products;
}
function getRow(product, index) {
    const objKeys = Object.keys(product);
    let row = `<tr>`;
    objKeys.map((key) => {
        row += `<td data-attr="${key}">${product[key]}</td>`;
    });
    row += `</tr>`;
    return row;
};

function getTable(products) {
    let productData = '';
    for(let key in products){
        productData += getRow(products[key],key);
    }
    tableOutput.innerHTML = productData;
}
  
const fetchProducts = (async()=>{
    try {
        tableProducts = await fetchData();
        if(tableProducts) {
            getTable(tableProducts);
            attachSortEvents(); 
            getCategories();
        }
    } catch (err) {
        console.error('Error parsing JSON data:', err);
    }
})();