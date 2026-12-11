import {
loadingEL,
results_loadingEL,
options_div_hideEL,
no_resultsEL,
selected_result_divEL
} from './common.js';

const search_Elements = [
    loadingEL,
    options_div_hideEL,
];

const res_Elements = [
    results_loadingEL,
    no_resultsEL,
    selected_result_divEL
];

export function show_searchLoader(element){

    search_Elements.forEach(el => {
        el.classList.add('hide');
    });

    if(element == loadingEL ){
        loadingEL.classList.remove('hide');
    }

    else if(element == options_div_hideEL){
        options_div_hideEL.classList.remove('hide');
    }    
};

export function res_pageHandler(element){

    res_Elements.forEach(el => {
        el.classList.add('hide');
    });

    if(element == results_loadingEL ){
        results_loadingEL.classList.remove('hide');
    }

    else if(element == selected_result_divEL){
        selected_result_divEL.classList.remove('hide');
    }

    else if(element == no_resultsEL){
        no_resultsEL.classList.remove('hide');
    }
};