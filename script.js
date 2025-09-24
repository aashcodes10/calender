let curDate = document.querySelector(".cur-Date");
let curMonth = document.querySelector(".dates");
let icons = document.querySelectorAll("header img");
let date = new Date();
let month = date.getMonth();
let year = date.getFullYear();

let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const calender = () => {
    curDate.innerHTML = `${months[month]} ${year}`;
    let firstdate = new Date(year, month, 0).getDay();
    let lastdate = new Date(year, month + 1, 0).getDate();
    let lastdateoflastmonth = new Date(year, month, 0).getDate();
    let litag = "";
    for (let i = firstdate; i > 0; i--) {
        litag += `<li class="notactive" >${lastdateoflastmonth - i + 1}</li>`;
    }
    for (let i = 1; i <= lastdate; i++) {
        let today = i === date.getDate() && month === new Date().getMonth() && year === new
            Date().getFullYear() ? 'active' : '';
        litag += `<li class=${today}>${i}</li>`;
    }
    curMonth.innerHTML = litag;

}
calender();

icons.forEach(element => {
    element.addEventListener("click", () => {
        month = element.id === "prev" ? month - 1 : month + 1;

        if (month < 0 || month > 11) {
            date = new Date(year, month);
            year = date.getFullYear();
            month = date.getMonth();
        }
        else{
            date = new Date();
        }
        calender();
    })
});