import {
    resultsEL,
    selected_result_divEL,
    mobileMedia,
    optionsDivEL,
    state
}from './common.js';

const handleJobSelection = () => {
    if (mobileMedia.matches) {
        resultsEL.classList.add('hide');
    };
};

const mobileckickHandler = (event) =>{
    if (!mobileMedia.matches) return;

    if(event.target.closest('.options')){
        resultsEL.classList.remove('hide');
        optionsDivEL.classList.add('hide');
        state.isSearchList = false;
    };

    if(event.target.closest('.backBTN')){
        resultsEL.classList.add('hide');
        optionsDivEL.classList.remove('hide');        
        state.isSearchList = true;
    };    
};


export const mobilePageHandler = () =>{
    if (!mobileMedia.matches) return;

    if(!state.isSearchList){
        resultsEL.classList.add('hide');
        optionsDivEL.classList.remove('hide');        
        state.isSearchList = true;
    }
    else{
        resultsEL.classList.remove('hide');
        optionsDivEL.classList.add('hide');        
        state.isSearchList = false;
    };    
};

document.addEventListener('click' , mobileckickHandler);
handleJobSelection();