import { state, updateState, applyStateModification } from './state.js';

function getSearchMatch(product) {
    let match = Object.keys(product).some((key) => {
        let currentItem = (typeof product[key] == "string") ? product[key].toLowerCase() : String(product[key]);
            return currentItem.indexOf(state.searchQuery) > -1;
    });
    return match;
}
function attachSearchEvents() {
    document.querySelector('.tab-search').addEventListener("keyup", (e) => {
        updateState('searchQuery', e.target.value.toLowerCase());
        applyStateModification();
    });
}

export { getSearchMatch, attachSearchEvents };
