import {state} from './common.js';

let localItems = localStorage.getItem('bookmarks');
if(localItems){
    state.bookmarkJobList = JSON.parse(localItems);
};