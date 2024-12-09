import { state, updateState, applyStateModification  } from './state.js';

function setTotalPages(filteredProducts, changeTotal) {
   let products = changeTotal ? filteredProducts : state.products;
   let totalPages = Math.ceil(products.length / state.itemsPerPage);
   return totalPages;
}

function getPagedProducts(filteredProducts) {
  const start = (state.currentPage - 1) * state.itemsPerPage;
  const end = start + state.itemsPerPage;
  let pagedProducts = filteredProducts.slice(start, end);
  return pagedProducts;
}

function renderPaginationButtons(filteredProducts, changeTotal) {
  if(changeTotal){
    let totalPages = setTotalPages(filteredProducts, changeTotal);
    if(totalPages < 1) totalPages = 1;
    updateState('totalPages', totalPages);
    updateState('currentPage', 1);
  }
  const displayedProducts = document.querySelector('.displayed-products');
  const allProducts = document.querySelector('.total-products');
  const pageNumbers = document.querySelector('.page-numbers');
  const prev = document.querySelector('.prev-page');
  const next = document.querySelector('.next-page');
  const first = document.querySelector('.first-page');
  const last = document.querySelector('.last-page');
  let pagesHtml = '';
    prev.classList.remove('inactive');
    next.classList.remove('inactive');
    first.classList.remove('inactive');
    last.classList.remove('inactive');
    for (let i = 1; i < state.totalPages; i++) {
      let activeClass = '';
      if(state.currentPage === i) activeClass = ' active';
      if (i <= 5) pagesHtml += `<button class="page-number${activeClass}" data-page="${i}">${i}</button>`;
    }
    if(state.totalPages > 5 && state.currentPage !=6 ) pagesHtml += `<span class="dots right">...</span>`;
    if(state.totalPages > 5 && state.currentPage > 5 && state.currentPage != state.totalPages) { 
      pagesHtml += `<button class="page-number active" data-page="${state.currentPage}">${state.currentPage}</button>`;
      if(state.currentPage != state.totalPages-1) pagesHtml += `<span class="dots left">...</span>`;
    }
    let activeClass = '';
    if(state.currentPage === state.totalPages) activeClass = ' active';
    pagesHtml += `<button class="page-number${activeClass}" data-page="${state.totalPages}">${state.totalPages}</button>`;
    pageNumbers.innerHTML = pagesHtml;
    if(state.currentPage == 1) {
      prev.classList.add('inactive');
      first.classList.add('inactive');
    }
    if(state.currentPage == state.totalPages) {
      next.classList.add('inactive');
      last.classList.add('inactive');
    }
    if(state.displayedProducts.length < state.itemsPerPage) displayedProducts.innerHTML = state.displayedProducts.length;
    else displayedProducts.innerHTML = state.itemsPerPage;
    let filteredProductsCount = filteredProducts.length > 0 ? filteredProducts.length: 0;
    allProducts.innerHTML = filteredProductsCount;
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
      applyStateModification();
    }
  });
}

export { renderPaginationButtons, attachPaginationEvents, getPagedProducts, setTotalPages};