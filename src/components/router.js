import {
results_loadingEL,
no_resultsEL,
selected_result_divEL,
getData,
state
} from './common.js';
import {res_pageHandler} from './spinner.js';
// import showResults from './showSearchRes.js';
import showError from './error.js';
import detail from './jobDetails.js';
import {mobilePageHandler} from './responsive.js';

const routeHandler = async () =>{

    const id = window.location.hash.substring(1);
    
    if(window.location.hash == '') return;
    res_pageHandler(results_loadingEL);
    mobilePageHandler()
    try{

        const data = await getData(`https://bytegrad.com/course-assets/js/2/api/jobs/${id}`);

        let option = data.jobItem;
        state.ActiveJobItem = option;        
        selected_result_divEL.innerHTML = detail(option);
        res_pageHandler(selected_result_divEL); 

    }catch(error){
        showError(error.message);
        console.log(error.message);
        res_pageHandler()
    }    

};

window.addEventListener('DOMContentLoaded' , routeHandler);
window.addEventListener('hashchange' , routeHandler);