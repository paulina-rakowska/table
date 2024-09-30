const fs = require('fs');

fs.readFile('products.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading the file:', err);
        return;
    }

    try {
        const jsonData = JSON.parse(data);

        const products = jsonData.products;

        console.table(products);
    } catch (err) {
        console.error('Error parsing JSON data:', err);
    }
});