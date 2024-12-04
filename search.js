import { state, updateState, applyStateModification } from './state.js';

function getSearchMatch(product) {
    let searchedKey = '';
    let match = Object.keys(product).some((key) => {
        let currentItem = (typeof product[key] == "string") ? product[key].toLowerCase() : String(product[key]);
        let isMatched = currentItem.indexOf(state.searchQuery) > -1;
        searchedKey = key;
        return isMatched;
    });
    let highlightedContent = '';
    let stringContent = product[searchedKey].toString();
    if(state.searchQuery != '' && match ){
        stringContent = stringContent.replace(/(<([^>]+)>)/ig, ''); //get rid of previous html tags
        console.log(stringContent);
        highlightedContent = stringContent.replace(
            new RegExp(state.searchQuery, 'gi'),
            '<span class="highlighted">$&</span>'
        );
    }
    if(highlightedContent !== '') product[searchedKey] = highlightedContent;
    return {
        "isMatched": match,
        "product": product
    }
}
function attachSearchEvents() {
    document.querySelector('.tab-search').addEventListener("keyup", (e) => {
        updateState('searchQuery', e.target.value.toLowerCase());
        applyStateModification();
    });
}

export { getSearchMatch, attachSearchEvents };
