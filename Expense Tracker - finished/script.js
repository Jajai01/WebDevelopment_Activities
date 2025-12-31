let addBtn = document.getElementById("addBtn");

let transactionContainer = document.getElementById("transCon");
let transactionTitle = document.getElementById("transTitle");
let amount = document.getElementById("amount");

let income = document.getElementById("income");
let expense = document.getElementById("expense");


let profit = document.getElementById("salary");
let incm = 0;
let expn = 0;
let count;
let close;

addBtn.addEventListener("click", () =>{
    let li = document.createElement("LI");
    let text = document.createTextNode(transactionTitle.value);
    li.classList.add("records");
    li.appendChild(text);
     close = document.createElement("SPAN");
    let h  = document.createTextNode("X");
    close.appendChild(h);
    li.appendChild(close);
    close.classList.add("close");
    transactionContainer.appendChild(li);
    let amountSpan = document.createElement("SPAN");
    amountSpan.textContent = amount.value;
    li.appendChild(amountSpan);
    li.classList.add("rightAlign");
    if(transactionTitle.value.match("salary")|| transactionTitle.value.match("Salary")|| transactionTitle.value.match("profit")){
    incm += parseFloat(amount.value);
    income.textContent = incm;
    saveData();
    }else{
        expn += parseFloat(amount.value);
        expense.textContent = expn;
        saveData();
    }
     count = incm - expn;
    profit.textContent = count;

    transactionTitle.value = "";
    amount.value = "";
    saveData();

    
});

transactionContainer.addEventListener("click", (e)=>{
    let temp = parseFloat(e.target.parentElement.lastChild.textContent);
    let cont1 = incm;
    let cont2 = expn;
   if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
   }
   if(e.target.parentElement.firstChild.textContent === "Salary"|| e.target.parentElement.firstChild.textContent === "salary"|| e.target.parentElement.firstChild.textContent === "SALARY"||
    e.target.parentElement.firstChild.textContent.match === "profit"){
    income.textContent = cont1 - temp;
    profit.textContent =  (cont1 - temp);
    incm = parseFloat(income.textContent);
    
   }else{
    expn  -= temp;
    expense.textContent = expn;
    profit.textContent =  parseFloat(profit.textContent) + temp;
    expn = expense.textContent;
   }
   if(profit.textContent === "0"){
        profit.textContent = expn - parseFloat(profit.textContent);
   }
   saveData();
});


function saveData(){
    localStorage.setItem("transactions", transactionContainer.innerHTML);
    localStorage.setItem("income", JSON.stringify(incm));
    localStorage.setItem("expense", JSON.stringify(expn));
    localStorage.setItem("balance", JSON.stringify(count));
}

function showData(){
    transactionContainer.innerHTML = localStorage.getItem("transactions");
    incm = JSON.parse(localStorage.getItem("income")) || 0;
    expn = JSON.parse(localStorage.getItem("expense")) || 0;
    count = JSON.parse(localStorage.getItem("balance")) || 0;

    income.textContent = incm;
    expense.textContent = expn;
    profit.textContent = count;
}
 showData();