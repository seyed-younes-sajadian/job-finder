import {
    selected_result_divEL,
    no_resultsEL,
    results_loadingEL,
    options_div_hideEL,
    resultsEL,
    options_div_resultsEL,
    loadingEL,
    getData,
    bookmarksJobList,
    state
} from './common.js';
import {res_pageHandler} from './spinner.js';
import detail from './jobDetails.js';
import showError from './error.js';



function selected_result_clickHandler(event){

    event.preventDefault();
    let selected_option = event.target.closest('.options');

    // چک میکنه ک اگر این عنصر دارای کلاس آپشن نیست ادامه نده چون ممکنه رو فضای خالی کلیک بشه 
    if(!selected_option)return;
    
    resultsDetails(selected_option)
    changeBackground_selectedOption(selected_option);    
}

//show selected_option details
const resultsDetails = async option=> {

    res_pageHandler(results_loadingEL);
    let options_profile = option.querySelector('.profile')
    let bgColor = getComputedStyle(options_profile).backgroundColor;
    let job_id = option.querySelector('a').getAttribute('href');    

    // fetch selected result details
    try{

        const data = await getData(`https://bytegrad.com/course-assets/js/2/api/jobs/${job_id}`);
        let option = data.jobItem;
        history.pushState(null,'',`/#${job_id}`);
        state.ActiveJobItem = option;
        selected_result_divEL.innerHTML = detail(option);
        document.querySelector('.profile_res').style.backgroundColor = bgColor;
        res_pageHandler(selected_result_divEL); 
        

    }catch(error){
        showError(error.message);
        console.log(error.message);
        res_pageHandler()
    }

}

// when the option select change thad back ground
function changeBackground_selectedOption(selected_option){

    let option = options_div_hideEL.querySelector('.options__active');
    if(option){
        option.classList.remove('options__active');
    }
    selected_option.classList.add('options__active');
}


options_div_resultsEL.addEventListener('click' , selected_result_clickHandler);
bookmarksJobList.addEventListener('click' , selected_result_clickHandler);