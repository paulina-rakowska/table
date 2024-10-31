const getCategories = () => {
    let categoryColumns = document.querySelectorAll(".sortable [data-attr='category']");
    const allCategories = [...categoryColumns].map((categoryColumn) => categoryColumn.textContent);
    const uniqueCategories = [...new Set(allCategories)];
    const categorySelect = document.querySelector('.tab-category-dropdown');
    Object.keys(uniqueCategories).map(key => categorySelect.add(new Option(uniqueCategories[key], parseInt(key)+1 )));
    attachFilterEvents(categorySelect, tableProducts);
}
const onCategoryChange = (categorySelect) => {
        if(categorySelect.value != 0){
            console.log("selected category");
            let filterText = categorySelect.options[categorySelect.selectedIndex].innerText;
            let filteredData = allSortedData?.filter((product) => (product.category == filterText));
            tableProducts = filteredData;
            tableOutput.innerHTML = '';
        }
        else {
            console.log("all categories");
            tableProducts = allSortedData;
        }
        getTable(tableProducts);
}
const attachFilterEvents = (categorySelect) => {
    categorySelect.addEventListener("change", (e) => onCategoryChange(categorySelect));
}