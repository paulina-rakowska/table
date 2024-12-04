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
                console.log("przed" + value );
                cleanedProduct[key] = removeHTMLTags(value);
                console.log("po" + cleanedProduct[key] );
            } else {
                // Copy the value as is if it's not a string
                cleanedProduct[key] = value;
            }
        }
        console.log(cleanedProduct);
        return cleanedProduct;
    });
    updateState('products', clearedProducts);
    console.log(clearedProducts);
    return clearedProducts;
};

function getSearchMatch(product) {
    let searchedKey = '';
    let match = Object.keys(product).some((key) => {
        if (typeof product[key] !== "string") return false;
        let currentItem = product[key].toLowerCase();
        let isMatched = currentItem.indexOf(state.searchQuery) > -1;
        searchedKey = key;
        return isMatched;
    });
    let highlightedContent = '';
    let stringContent = product[searchedKey].toString();
    if(state.searchQuery != '' && match ){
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
    let timer;            
    document.querySelector('.tab-search').addEventListener("keyup", (e) => {
        let searchPhrase = e.target.value.toLowerCase();

        clearTimeout(timer);

        timer = setTimeout(() => {
            updateState('searchQuery', searchPhrase);
            console.log('state updated');
            applyStateModification();
        }, 500);
    });
}

export { clearSearch, getSearchMatch, attachSearchEvents };
