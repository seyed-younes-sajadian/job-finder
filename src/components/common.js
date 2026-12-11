export const wrapperEL = document.querySelector('.wrapper');
export const ErrorEL = document.querySelector('.error');
export const error__textEL = document.querySelector('.error__text');
export const Error_visibleEL = document.querySelector('.error--visible');
export const searchBoxFormEL = document.querySelector('.searchBox_div');
export const inputsearchEL = document.querySelector('.textbox');
export const options_div_hideEL = document.querySelector('.options_div_hide');
export const loadingEL = document.querySelector('.loading');
export const results_loadingEL = document.querySelector('.res_loading');
export const no_resultsEL = document.querySelector('.no_results');
export const resultsEL = document.querySelector('.results');
export const optionsDivEL = document.querySelector('.options_div');
export const optionsEL = document.querySelector('.options');
export const NumberOfResultsEL = document.querySelector('.NumberOfResults');
export const mobileMedia = window.matchMedia('(max-width: 1150px)');
export const optionEL = document.querySelector('.option');
export const options_div_resultsEL = document.querySelector('.options_div_results'); 
export const selected_result_divEL = document.querySelector('.selected_result_div');
export const sortingEL = document.querySelector('.options_div_header_part2');
export const relewantEL = document.querySelector('.options_div_header_part2_relewant');
export const recentEL = document.querySelector('.options_div_header_part2_recent');
export const pageinationDivEL = document.querySelector('.options_div_pageNmber');
export const pageNumberEL = document.querySelector('.numberOfPage');
export const praviousPageEL = document.querySelector('.options_div_pageNmber_praviousPage');
export const nextPageEL = document.querySelector('.options_div_pageNmber_nextPage');
export const ITEM_NUMBER_PAGE = 6;
export const bookmark_divEL = document.querySelector('.logo_and_bookmarks_div .bookmarks-btn');
export const bookmarkResIcon = document.querySelector('.bookmark_div .bookmark_icon');
export const bookmarksJobList = document.querySelector('.job-list--bookmarks');

// HELPER FUNCTION
export const getData = async url =>{

    const resp = await fetch(url);
    const data = await resp.json();

    if(!resp.ok){
        throw new Error(data.description);
    }  
    
    return data;
}

// STATE
export const state = {
    searchJobItems : [],
    currentpage : 1,
    ActiveJobItem : {},
    bookmarkJobList : [],
    isSearchList : true
};