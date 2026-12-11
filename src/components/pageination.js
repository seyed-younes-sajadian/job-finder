import { 
state,
pageinationDivEL,
pageNumberEL,
praviousPageEL,
nextPageEL,
ITEM_NUMBER_PAGE
} from './common.js';
import showResults from './showSearchRes.js';


const pagingHandler = event =>{
    const clickedButton = event.target.closest('.hover_efect');
    if (!clickedButton) return;
    
    const IsNext = clickedButton.className.includes('next') ? true : false;
    
    IsNext ? state.currentpage ++ : state.currentpage --;
    showResults(state.searchJobItems);
    pageBtnHandler();

};

const pageBtnHandler = () =>{
    pageNumberEL.textContent = state.currentpage;
    if(state.currentpage != 1){
        praviousPageEL.classList.remove('flashHide');
    }

    else {
        praviousPageEL.classList.add('flashHide');
    } 


    if((state.searchJobItems.length - (state.currentpage*ITEM_NUMBER_PAGE)) > 0){
        nextPageEL.classList.remove('flashHide');
    }
    
    else {
        nextPageEL.classList.add('flashHide');
    }     
};

pageinationDivEL.addEventListener('click' , pagingHandler);

export default pageBtnHandler;