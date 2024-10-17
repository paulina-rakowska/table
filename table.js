const tableOutput = document.getElementById("productData");
const tableHeaders = document.querySelectorAll(".tab-column");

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
    row += `<tr>`;
    return row;
};
function sortData(data, param, direction = "ascending") {
    tableOutput.innerHTML = '';
    const sortedData =
      direction == "ascending"
        ? [...data].sort(function (a, b) {
            if (a[param] < b[param]) {
              return -1;
            }
            if (a[param] > b[param]) {
              return 1;
            }
            return 0;
          })
        : [...data].sort(function (a, b) {
            if (b[param] < a[param]) {
              return -1;
            }
            if (b[param] > a[param]) {
              return 1;
            }
            return 0;
          });
  
    getTable(sortedData);
};

function getTable(products) {
    let productData = '';
    for(let key in products){
        productData += getRow(products[key],key);
    }
    tableOutput.innerHTML = productData;
}
function resetButtons(event) {
    [...tableHeaders].map((header) => {
      if (header !== event.target) {
        header.removeAttribute("aria-sort");
      }
    });
};
function attachEvents(products) {
    [...tableHeaders].map((header) => {
        header.addEventListener("click", (e) => {
          resetButtons(e);
          let sort = e.target.getAttribute("aria-sort");
          let id = e.target.getAttribute("data-id");
          if (sort == "descending" || sort == null) {  //if column is sorted descending or it is not sort at all
            sortData(products, id, "ascending");
            e.target.setAttribute("aria-sort", "ascending");
          } else {    //if column is sorted ascending
            sortData(products, id, "descending");
            e.target.setAttribute("aria-sort", "descending");
          }
        });
    });    
}
  
const fetchProducts = (async()=>{
    try {
        let products = await fetchData();
        if(products) {
            getTable(products);
            attachEvents(products); 
        }
    } catch (err) {
        console.error('Error parsing JSON data:', err);
    }
})();