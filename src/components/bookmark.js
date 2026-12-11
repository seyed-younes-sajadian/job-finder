import { 
bookmark_divEL,
bookmarkResIcon,
bookmarksJobList,
resultsEL,
selected_result_divEL,
state
} from './common.js';
import showResults from './showSearchRes.js';

const clickHandler = (event) =>{
    if(!event.target.closest('.bookmark_icon')) return;
    const icon = document.querySelector('.bookmark_div .bookmark_icon');
    icon.classList.toggle('bookmarkActive');
    if(state.bookmarkJobList.some(item => item.id == state.ActiveJobItem.id)){
        const index = state.bookmarkJobList.findIndex(
        item => item.id == state.ActiveJobItem.id
        );
        state.bookmarkJobList.splice(index, 1);
    }
    else{
        state.bookmarkJobList.push(state.ActiveJobItem);
    }
    localStorage.setItem('bookmarks' , JSON.stringify(state.bookmarkJobList));
    showResults(state.searchJobItems,'search');
};

const mouseEnterHandler = () =>{
    bookmarksJobList.classList.add('job-list--visible');
    showResults(state.bookmarkJobList,'bookmark');
};
const mouseLeaveHandler = () =>{
    bookmarksJobList.classList.remove('job-list--visible');
};


bookmark_divEL.addEventListener('mouseenter' , mouseEnterHandler)
bookmark_divEL.addEventListener('mouseleave' , mouseLeaveHandler)
resultsEL.addEventListener('click' , clickHandler)