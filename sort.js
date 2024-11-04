function sortData(data, param, direction = "ascending") {
  console.log("sort function");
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
    return sortedData;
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
function attachSortEvents() {
   allSortedData = tableProducts;
    [...tableHeaders].map((header) => {
        header.addEventListener("click", (e) => {
          resetButtons(e);
          let sort = e.target.getAttribute("aria-sort");
          let id = e.target.getAttribute("data-id");
          let tempData = null
          // console.log("klik");
          // console.log(tableProducts);
          // console.log(allSortedData);
          if (sort == "descending" || sort == null) {  //if column is sorted descending or it is not sorted at all
            tempData = sortData(tableProducts, id, "ascending");
            console.log("tempData");
            console.log(tempData);
            allSortedData = sortData(allSortedData, id, "ascending");
            console.log(allSortedData);
            e.target.setAttribute("aria-sort", "ascending");
          } else {    //if column is sorted ascending
            tempData = sortData(tableProducts, id, "descending");
            console.log("tempData");
            console.log(tempData);
            allSortedData = sortData(allSortedData, id, "ascending");
            console.log(allSortedData);
            e.target.setAttribute("aria-sort", "descending");
          }
          getTable(tempData);
        });
    });    
}