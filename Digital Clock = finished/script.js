let hours = document.getElementById("hours");
let mins = document.getElementById("mins");
let sec = document.getElementById("sec");


function digitalclock(){

let currentDate = new Date();
hours.innerHTML = (currentDate.getHours()<10? "0":"")+currentDate.getHours();
mins.innerHTML = (currentDate.getMinutes()<10? "0":"")+currentDate.getMinutes();
sec.innerHTML = (currentDate.getSeconds()<10? "0":"")+currentDate.getSeconds();
}
setInterval(digitalclock,1000);