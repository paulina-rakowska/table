try {
    fetch("products.json",{
        headers: {
          "Content-Type": "application/json",
        },
      })
    .then(function (response){
        return response.json();
    })
    .then(function(data){
        let products = data.products;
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
    })
} catch (err) {
    console.error('Error parsing JSON data:', err);
}