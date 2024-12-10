import { state, updateState, applyStateModification } from './state.js';

function removeHTMLTags(string) {
    return string.replace(/<\/?[^>]+(>|$)/g, "");
}
function containsHTMLTags(string) {
    const htmlTagPattern = /<\/?[^>]+(>|$)/g;
    return htmlTagPattern.test(string);
}
function clearSearch() {
    let clearedProducts = state.products.map(product => {
        let cleanedProduct = {};
    
        // Iterate over each key-value pair of the product object
        for (let [key, value] of Object.entries(product)) {
            if (typeof value === 'string' && containsHTMLTags(value)) {
                // Remove HTML tags if the value is a string
                cleanedProduct[key] = removeHTMLTags(value);
            } else {
                // Copy the value as is if it's not a string
                cleanedProduct[key] = value;
            }
        }
        return cleanedProduct;
    });
    updateState('products', clearedProducts);
    return clearedProducts;
};

function getSearchMatch(product) {
    let searchedKeys = [];
    let match = Object.keys(product).filter((key) => {
        if (typeof product[key] !== "string") return false;
        let currentItem = product[key].toLowerCase();
        let isMatched = currentItem.indexOf(state.searchQuery) > -1;
        if(isMatched ) {
            searchedKeys.push(key);
            return isMatched;
        }
        else return false;
    });
    for (var i = 0; i < searchedKeys.length; ++i) {
        let highlightedContent = '';
        let stringContent = product[searchedKeys[i]].toString();
        if(state.searchQuery != '' && match.length > 0 ){
            highlightedContent = stringContent.replace(
                new RegExp(state.searchQuery, 'gi'),
                '<span class="highlighted">$&</span>'
            );
        }
        if(highlightedContent !== '') product[searchedKeys[i]] = highlightedContent;
    } 
    return {
        "matched": match,
        "product": product
    }
}
function attachSearchEvents() {
    let timer;            
    document.querySelector('.tab-search').addEventListener("keyup", (e) => {
        let searchPhrase = e.target.value.toLowerCase();

        clearTimeout(timer);

        timer = setTimeout(() => {
            updateState('searchQuery', searchPhrase);
            updateState('currentPage', 1);
            applyStateModification();
        }, 500);
    });
}

export { clearSearch, getSearchMatch, attachSearchEvents };
