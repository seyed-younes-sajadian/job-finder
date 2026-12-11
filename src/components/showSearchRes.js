import {
options_div_hideEL,
loadingEL,
NumberOfResultsEL,
state,
ITEM_NUMBER_PAGE,
bookmarksJobList
} from './common.js';

function showResults(dataList,wichJobList = 'search'){
    const jobListEL = wichJobList == 'search' ?  options_div_hideEL : bookmarksJobList;
    wichJobList == 'search' ? numberOfResults(dataList.length):'';
    jobListEL.innerHTML ='';
    let list = dataList.slice(state.currentpage *ITEM_NUMBER_PAGE -ITEM_NUMBER_PAGE,state.currentpage*ITEM_NUMBER_PAGE);
    if(wichJobList != 'search')list = dataList;
    list.forEach(data => {
            jobListEL.insertAdjacentHTML('beforeend' , 
                `<div class="options hover_efect ${state.ActiveJobItem.id == data.id?'options__active':''}">
                    <a class='optionLink' href='${data.id}'>
                        <div class="options_part1">
                            <div class="profile">${data.badgeLetters}</div>
                        </div>
                        <div class="options_part2">
                            <div class="column1">${data.title}</div>
                            <div class="column2">${data.company}</div>
                            <div class="column3">
                                <div class="employment_type"><img src="images/clock-solid-full.svg" alt=""><span>${data.duration}</span></div>
                                <div class="salary"><img src="images/dollar-sign-solid-full.svg" alt=""><span>${data.salary}</span></div>
                                <div class="job_location"><img src="images/location-dot-solid-full.svg" alt=""><span>${data.location}</span></div>
                            </div>
                        </div>
                        <div class="options_part3">
                            <div class=" hover_efect"> <i class="fa-solid fa-bookmark bookmark_icon ${state.bookmarkJobList.some(el => el.id == data.id)? 'bookmarkActive': ''}"></i> </div><span class="posted_time">${data.daysAgo}d</span>
                        </div>
                    </a>
                </div>`)
    });
    jobListEL.classList.remove('hide');
    loadingEL.classList.add('hide');
}

// set number of results
function numberOfResults(number){
    NumberOfResultsEL.textContent = number;
}

export default showResults;