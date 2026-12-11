import {
    loadingEL,
    no_resultsEL,
    options_div_hideEL,
    selected_result_divEL,
    results_loadingEL,
    inputsearchEL,
    NumberOfResultsEL,
    searchBoxFormEL,
    getData,
    state,
    relewantEL,
    recentEL,
    optionsDivEL
} from './common.js'
import showError from './error.js';
import showResults from './showSearchRes.js';
import pageBtnHandler from './pageination.js';
import {mobilePageHandler} from './responsive.js';
import {show_searchLoader,res_pageHandler} from './spinner.js';

show_searchLoader()
res_pageHandler(no_resultsEL)


// search component
const inputFilter = async event =>{

    // اگر لیست پنهان بود اجرا شو اگر نبود نشو
    if(optionsDivEL.closest('.hide')){
        mobilePageHandler();
    }

    // از کار انداختن کار های پیشفرض ایونت
    event.preventDefault();
    const forbidernPatern = /[0-9]/;
    // برسی وجود نداشتن اعداد
    const cheek = forbidernPatern.test(inputsearchEL.value);
    if(cheek){
        showError('yout search may not contain numbers');
        return;
    }

    inputsearchEL.blur();
    show_searchLoader(loadingEL)


    try{
        const data = await getData(`https://bytegrad.com/course-assets/js/2/api/jobs?search=${inputsearchEL.value}`);

        state.searchJobItems = data.jobItems;
        state.currentpage = 1;
        showResults(state.searchJobItems);
        pageBtnHandler();
        relewantEL.classList.remove('sort_active');
        recentEL.classList.remove('sort_active');

    }catch(error){
        showError(error.message);
        console.log(error.message);
        show_searchLoader()
    }

}


searchBoxFormEL.addEventListener('submit' , inputFilter);