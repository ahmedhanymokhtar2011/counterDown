// the end of the year to count down
// 1000 milliseconds = 1 sec
let countDownDate = new Date("Feb 7, 2026 22:59:59").getTime();

let counter = setInterval(() => {
    
    // get date now
    let dateNow = new Date().getTime();
    
    // get difference between now and countdown date
    let dateDiff = countDownDate - dateNow;

    // get time units
    let days = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
    let hours = Math.floor((dateDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((dateDiff % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((dateDiff % (1000 * 60)) / 1000);
 
    // display results
    document.querySelector(".days").innerHTML = days;
    document.querySelector(".hours").innerHTML = hours < 10 ? `0${hours}` : hours;
    document.querySelector(".minutes").innerHTML = minutes < 10 ? `0${minutes}` : minutes;
    document.querySelector(".seconds").innerHTML = seconds < 10 ? `0${seconds}` : seconds;

    // if the countdown is finished
    if (dateDiff < 0) {
        clearInterval(counter);
    }

}, 1000);
