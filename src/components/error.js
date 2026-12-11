import { 
ErrorEL,
Error_visibleEL,
error__textEL
} from './common.js';

const showError = message => {

    ErrorEL.classList.add('error--visible');
    error__textEL.textContent = message;
    setTimeout( () => {
        ErrorEL.classList.remove('error--visible');
    } , 4000);
};

export default showError;