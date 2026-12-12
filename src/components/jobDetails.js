// import {
//     resBookmark_divEL,
//     state
// }from './common.js';
import { state } from './common.js';
const detail = option => {return `
    <div class="selected_result">
        <div class="image_div">
            

            <img
            class="result_image"
            src="${option.coverImgURL}"
            onerror="this.onerror=null; this.src='/job-finder/images/result_Image.jpg';"
            alt="image"
            >

            <div class="on_image_info">

                <div class="div_apply_back">
                    <div class="backBTN"><i class="fa-solid fa-angle-left" style="color:white;"></i></div>        
                    <a class="apply" href='${option.companyURL}'>apply</a>
                </div>

                <div class="div_profile_title_category">
                    <div class="div_profile">
                        <div class="profile_res">${option.badgeLetters}</div>
                    </div>
                    <div class="div_title_category">
                        <div class="job_title">${option.title}</div>
                        <div class="job_category">${option.company}</div>
                    </div>
                </div>
                
            </div>

        </div>

        <div class="part1">
            <span class="posted_time">${`${option.daysAgo}d`}</span>
            <div class="bookmark_div"> <i class="fa-solid fa-bookmark bookmark_icon ${state.bookmarkJobList.some(el => el.id == option.id)? 'bookmarkActive': ''}"></i> </div>
            <div class="description">${option.description}</div>
        </div>

        <div class="part2">
            <div class="employment_type part2EL"><img src="/job-finder/images/clock-solid-full.svg" alt=""><span class="employment_type_span">${option.duration}</span></div>
            <div class="salary part2EL"><img src="./images/dollar-sign-solid-full.svg" alt=""><span class="salary_span">${option.salary}</span></div>
            <div class="job_location part2EL"><img src="./images/location-dot-solid-full.svg" alt=""><span class="job_location_span">${option.location}</span></div>                        
        </div>

        <div class="part3">
            <div class="qualificatioin">
                <span class="main_name">Qualificatioin</span>
                <span class="description">other qualificatioin may apply</span>
            </div>
            <div class="features">                            
                ${option.qualifications.map(qu => `<span>${qu}</span>` ).join('')}
            </div>
        </div>

        <div class="part4">

            <div class="text">
                <span class="headline">Company Reviews</span>
                <span class="description">Recent things people are saying</span>
            </div>

            <div class="comments_box">
                ${option.reviews.map( comment => `<span>${comment}</span>` ).join('')}
            </div> 

        </div>
        <div class="part5">
            <span>If possible, please reference that you found the job on <b>mmDev</b>, we would really appreciate it</span>
        </div>                    
    </div>`};


export default detail;