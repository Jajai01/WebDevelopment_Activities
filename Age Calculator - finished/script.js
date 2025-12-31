let btnCalculate = document.getElementById("btn");
let userInput = document.getElementById("date");
let result = document.getElementById("result");
userInput.max = new Date().toISOString().split("T")[0];

btnCalculate.addEventListener("click",calculateAge);

function calculateAge(){
    let UserAge = new Date(userInput.value);

    let Uday = UserAge.getDay(); 
    let UMonth= UserAge.getMonth() + 1; 
    let UYear = UserAge.getYear(); 

    let date = new Date();

    let nowDay = date.getDate();
    let nowMonth = date.getMonth() + 1;
    let nowYear = date.getYear();

    let year, month, day;

    year = nowYear - UYear;

    if(nowMonth >= UMonth){
        month = nowMonth - UMonth;
    }else{
        year--;
        month = 12 + nowMonth - UMonth;
    }

    if(nowDay >= Uday){
        day = nowDay - Uday;
    }else{
        month--;
        getDaysinMonth(Uyear-UMonth)+ nowDay - Uday;
    }
    if(month < 0){
        month = 11;
        year--;
    }
    result.innerHTML = `Your are <span>${year}</span> old and <span>${month}</span> months and <span>${day}</span> days`;
}
function getDaysinMonth(year,month){
    return new Date(year,month, 0).getDate();
}

