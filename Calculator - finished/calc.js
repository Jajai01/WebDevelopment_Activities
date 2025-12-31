let inputArea = document.getElementById("inputCon");
let mod = document.getElementById("warning");
let Closebtn = document.getElementById("closeBtn");
let warn = document.getElementById("warning");
let total = document.getElementById("total1");
let clear = document.getElementById("clearAll");
let del = document.getElementById("delete");
const num = document.querySelectorAll('.num');
let view = document.getElementById("view");
let operand1;
let operand2;
let operator;
let result;
Closebtn.onclick = function(){warn.style.display = "none"}
inputArea.addEventListener("input",InputChecker);

function InputChecker(){
    let real = Number.parseInt(inputArea.value);
    if(Number.isInteger(real)){
    }else if(!Number.isInteger(real)){
    warn.style.display = "block";
    }
}

const myDivs = document.querySelectorAll('.operator');
myDivs.forEach(function(divs){
    divs.addEventListener("click",function(){
        operand1 =  inputArea.value;
        view.textContent += operand1;
        inputArea.value += divs.textContent;
        view.textContent = view.textContent + " " + divs.textContent ;
        operator = divs.textContent;
        inputArea.value = " ";
    })
    
});

total.onclick = function(){
    operand2 = Number.parseInt(inputArea.value);
    operand1 = Number.parseInt(operand1);
    view.textContent += " " + operand2;
   if(operator == "+"){
    result = operand1 + operand2;
   }else if(operator == "-"){
    result = operand1 - operand2;
   }else if(operator == "*"){
    result = operand1 * operand2;
   }else if(operator == "/"){
        if(operand2 == 0){
            inputArea = "0 is not allowed to be denominator."
        }else{
            result = operand1 / operand2;
        }
   }
   inputArea.value = result;
   view.textContent += " ||" ;
}
clear.onclick = function(){
    operand1 = "";
    operand2 = "";
    operator = "";
    inputArea.value = "";
    view.textContent = "";
}
del.onclick = function(){
    inputArea.value =  inputArea.value.substring(0,inputArea.value.length - 1); 
    view.textContent = "delete ";
}

    num.forEach(function(number){
        number.addEventListener("click",function(){
      inputArea.value += number.textContent;
   });
    });

