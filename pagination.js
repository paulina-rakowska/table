import { state, applyStateModification  } from './state.js';

function setTotalPages() {
   let totalPages = Math.ceil(state.displayedProducts.length / state.itemsPerPage);
   return totalPages;
}

function getPagedProducts() {
  const start = (state.currentPage - 1) * state.itemsPerPage;
  const end = start + state.itemsPerPage;
  let pagedProducts = state.products.slice(start, end);
  console.log(start);
  console.log(end);
  console.log(pagedProducts);
  return pagedProducts;
}

function renderPaginationButtons() {
  const pageNumbers = document.querySelector('.page-numbers');
  let pagesHtml = '';

  if (state.totalPages <= 5) {
    for (let i = 1; i <= state.totalPages; i++) {
      let activeClass = '';
      if(state.currentPage === i) activeClass = ' active';
      pagesHtml += `<button class="page-number${activeClass}" data-page="${i}">${i}</button>`;
    }
  } else {
    // Render the first 5 pages as described and ellipsis
    pagesHtml += `<button class="page-number" data-page="1">1</button>`;
    pagesHtml += `<button class="page-number" data-page="2">2</button>`;
    pagesHtml += `<button class="page-number" data-page="3">3</button>`;
    pagesHtml += `<button class="page-number" data-page="4">4</button>`;
    pagesHtml += `<button class="page-number" data-page="5">5</button>`;
    pagesHtml += `<span>...</span>`;
    pagesHtml += `<button class="page-number" data-page="${state.totalPages}">${state.totalPages}</button>`;
  }

  pageNumbers.innerHTML = pagesHtml;
  applyStateModification();
}

function attachPaginationEvents() {
  document.querySelector('.pagination').addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
      const button = event.target;
      if (button.classList.contains('first-page')) {
        state.currentPage = 1;
      } else if (button.classList.contains('prev-page')) {
        state.currentPage = Math.max(1, state.currentPage - 1);
      } else if (button.classList.contains('next-page')) {
        state.currentPage = Math.min(state.totalPages, state.currentPage + 1);
      } else if (button.classList.contains('last-page')) {
        state.currentPage = state.totalPages;
      } else if (button.classList.contains('page-number')) {
        state.currentPage = parseInt(button.getAttribute('data-page'));
      }
      renderPaginationButtons();
    }
  });
}

export { renderPaginationButtons, attachPaginationEvents, getPagedProducts, setTotalPages};