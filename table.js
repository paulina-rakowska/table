async function fetchData() {
    let response = await fetch('products.json').catch((error) => {
        return console.log(error);
    });
    const jsonData = await response.json();
    const products = await jsonData.products;
    return products;
}

const fetchProducts = (async()=>{
    try {
        let products = await fetchData();
        let tableOutput = document.querySelector("#productData");
        if(products) {
            let productData = '';
            for(let product of products){
                productData += `<tr>
                                    <td>${product.productName}</td>
                                    <td>${product.category}</td>
                                    <td>${product.price}</td>
                                    <td>${product.stock}</td>
                                    <td>${product.rating}</td>
                                </tr>`;
            }
            tableOutput.innerHTML = productData;
        }
    } catch (err) {
        console.error('Error parsing JSON data:', err);
    }
})();