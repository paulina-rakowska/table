const getCategories = (products) => {
    let categoryColumns = document.querySelectorAll(".sortable [data-attr='category']");
    const allCategories = [...categoryColumns].map((categoryColumn) => categoryColumn.textContent);
    const uniqueCategories = [...new Set(allCategories)];
    const categorySelect = document.querySelector('.tab-category-dropdown');
    Object.keys(uniqueCategories).map(key => categorySelect.add(new Option(uniqueCategories[key], parseInt(key)+1 )));
    attachFilterEvents(categorySelect, products);
}
const onCategoryChange = (categorySelect, products) => {
        if(categorySelect.value != 0){
            let filterText = categorySelect.options[categorySelect.selectedIndex].innerText;
            let filteredData = products.filter((product) => (product.category == filterText));
            tableOutput.innerHTML = '';
            getTable(filteredData);
        }
        else {
            getTable(products);
        }
}
const attachFilterEvents = (categorySelect, products) => {
    categorySelect.addEventListener("change", (e) => onCategoryChange(categorySelect, products));
}