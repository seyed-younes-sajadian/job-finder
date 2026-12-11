import {
    sortingEL,
    relewantEL,
    recentEL,
    state
} from './common.js';
import showResults from './showSearchRes.js';
import pageBtnHandler from './pageination.js';
const clickHandler = event =>{
    
    const clickedButton = event.target.closest('.hover_efect');

    if(!clickedButton){
        return;
    }

    const IsRecent = clickedButton.className.includes('recent')? true : false;
    if(IsRecent){
        relewantEL.classList.remove('sort_active');
        recentEL.classList.add('sort_active');
        state.searchJobItems.sort((a,b) => {
            return a.daysAgo - b.daysAgo;
        });
    }
    else{
        recentEL.classList.remove('sort_active');
        relewantEL.classList.add('sort_active');
        state.searchJobItems.sort((a,b) => {
            return b.daysAgo - a.daysAgo;
        });
    };
    state.currentpage = 1;
    pageBtnHandler();
    showResults(state.searchJobItems);
}


sortingEL.addEventListener('click' , clickHandler);