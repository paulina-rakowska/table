const getCategories = () => {
    let categoryColumns = document.querySelectorAll(".sortable [data-attr='category']");
    const allCategories = [...categoryColumns].map((categoryColumn) => categoryColumn.textContent);
    const uniqueCategories = [...new Set(allCategories)];
    const categorySelect = document.querySelector('.tab-category-dropdown');
    Object.keys(uniqueCategories).map(key => categorySelect.add(new Option(uniqueCategories[key], parseInt(key)+1 )));
    attachFilterEvents(categorySelect, tableProducts);
}
const onCategoryChange = (categorySelect) => {
    console.log("filter function");
    console.log(allSortedData);
        if(categorySelect.value != 0){
            let filterText = categorySelect.options[categorySelect.selectedIndex].innerText;
            let filteredData = allSortedData?.filter((product) => (product.category == filterText));
            tableProducts = filteredData;
            tableOutput.innerHTML = '';
        }
        else {
            tableProducts = allSortedData;
        }
        console.log(tableProducts);
        getTable(tableProducts);
}
const attachFilterEvents = (categorySelect) => {
    categorySelect.addEventListener("change", (e) => onCategoryChange(categorySelect));
}