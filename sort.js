import { updateState, applyStateModification } from './state.js';
import { tableHeaders } from './table.js';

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

export { attachSortEvents };