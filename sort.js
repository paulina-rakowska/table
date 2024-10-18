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
function resetButtons(event) {
    [...tableHeaders].map((header) => {
      if(event) {
        if (header !== event.target) {
          header.removeAttribute("aria-sort");
        }
      }
      else {
        header.removeAttribute("aria-sort");
      }
    });
};
function attachSortEvents(products) {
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