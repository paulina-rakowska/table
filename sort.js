import { state, updateState, applyStateModification } from './state.js';
import { tableHeaders } from './table.js';

function sortData(clearedProducts) {
  let products = clearedProducts ? clearedProducts : state.products;
  let sortedProducts = products.sort((a, b) => {
    const param = state.sortKey;
    if (state.sortOrder === 'ascending') {
      return a[param] < b[param] ? -1 : a[param] > b[param] ? 1 : 0;
    } else {
      return a[param] > b[param] ? -1 : a[param] < b[param] ? 1 : 0;
    }
  });
  return sortedProducts;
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
}

function attachSortEvents() {
    [...tableHeaders].map(header => {
        header.addEventListener('click', e => {
            resetButtons(e);
            let sortKey = e.target.getAttribute('data-id');
            let currentSortOrder = e.target.getAttribute('aria-sort');
            let newSortOrder = '';
            if(currentSortOrder === 'descending' || currentSortOrder === null) {
              newSortOrder = 'ascending';
              e.target.setAttribute("aria-sort", "ascending");
            }
            else {
              newSortOrder = 'descending';
              e.target.setAttribute("aria-sort", "descending");
            }
            updateState('sortKey', sortKey);
            updateState('sortOrder', newSortOrder);
            applyStateModification();
        });
    });
}
function attachMobileSortEvents () {
  const tableMobileHeaders = document.querySelectorAll("#productData td");
  [...tableMobileHeaders].map(header => {
    header.addEventListener('click', e => {
        let newSortKey = e.target.getAttribute('data-attr');
        let tabHeader = document.querySelector('.tab-column[data-id="'+newSortKey+'"]');
        tabHeader.click();
    });
});
}

export { attachSortEvents, attachMobileSortEvents, sortData };