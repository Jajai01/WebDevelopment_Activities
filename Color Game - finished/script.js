let rollBtn = document.getElementById("rollBtn");
let betValue = document.getElementById("betValue");
let usersMoney = document.getElementById("usersMoney");
let betOfUser = document.getElementById("betOfUser");
let betBtn = document.getElementById("betBtn");
let UserMoney = 100;
let count ;
let UsersBet;
let num1 ;
let num2 ;
let num3;
rollBtn.addEventListener("click",roll);
usersMoney.innerText = "Your money: "+ UserMoney;
let betMap = new Map();

function roll(){
    if(betValue.value === ""){
        alert("Place a bet first");
    }else if(getBet()===true){
        rollingofBoxes();
        checker();
    }

}
function getBet(){
       let betCount = 0;
       let buttons = document.querySelectorAll(".betBtn");
       buttons.forEach(function(value){
       value.addEventListener("click",colorGetter);
       });

          for(let x of betMap){
          betOfUser.textContent = x;
    }
       return true;

}
function colorGetter(e){
    if(e.target.textContent === "Pink"){
      betMap.set("Pink",betValue.value);
      UsersBet = 1;
    }else if(e.target.textContent === "White"){
      betMap.set("White",betValue.value);
      UsersBet = 2;
    }else if(e.target.textContent === "Blue"){
      betMap.set("Blue",betValue.value);
      UsersBet = 3;
    }else if(e.target.textContent === "Yellow"){
      betMap.set("White",betValue.value);
      UsersBet = 4;
    }else if(e.target.textContent === "Red"){
      betMap.set("Red",betValue.value);
      UsersBet = 5;
    }else if(e.target.textContent === "Green"){
      betMap.set("Green",betValue.value);
      UsersBet = 6;
    }
      if(betMap.size === 0){
        alert("Insert your bet!");
       }
}
betBtn.addEventListener("click",getBet);


function rollingofBoxes(){
     num1 = Math.floor((Math.random()*6)+ 1);
    num2 = Math.floor((Math.random()*6)+ 1);
    num3 = Math.floor((Math.random()*6)+ 1);

    let boxOne = document.getElementById("boxOne");
    let boxTwo = document.getElementById("boxTwo");
    let boxThree = document.getElementById("boxThree");

    if(num1 === 1){
        boxOne.style.backgroundColor = "pink";
    }else if(num1 === 2){
        boxOne.style.backgroundColor = "white";
    }else if(num1 === 3){
        boxOne.style.backgroundColor = "blue";
    }else if(num1 === 4){
        boxOne.style.backgroundColor = "yellow";
    }else if(num1 === 5){
        boxOne.style.backgroundColor = "red";
    }else if(num1 === 6){
        boxOne.style.backgroundColor = "green";
    }

        if(num2 === 1){
        boxTwo.style.backgroundColor = "pink";
    }else if(num2 === 2){
        boxTwo.style.backgroundColor = "white";
    }else if(num2 === 3){
        boxTwo.style.backgroundColor = "blue";
    }else if(num2 === 4){
        boxTwo.style.backgroundColor = "yellow";
    }else if(num2 === 5){
        boxTwo.style.backgroundColor = "red";
    }else if(num2 === 6){
        boxTwo.style.backgroundColor = "green";
    }

     if(num3 === 1){
        boxTwo.style.backgroundColor = "pink";
    }else if(num3 === 2){
        boxThree.style.backgroundColor = "white";
    }else if(num3 === 3){
        boxThree.style.backgroundColor = "blue";
    }else if(num3 === 4){
        boxThree.style.backgroundColor = "yellow";
    }else if(num3 === 5){
        boxThree.style.backgroundColor = "red";
    }else if(num3 === 6){
        boxThree.style.backgroundColor = "green";
    }

}

function checker(){
    let computersChoice = [num1, num2,num3];
    let sameColor = 0; 
    alert(UsersBet);
    alert(computersChoice);
    for(let i = 0; i < computersChoice.length ; i++){
        if(UsersBet === computersChoice[i]){
            sameColor++;
        }
    }
    if(sameColor === 0){
    UserMoney = (UserMoney - betValue.value);
    }if(sameColor > 0){
    UserMoney = UserMoney+ (sameColor*betValue.value);
    }

    usersMoney.innerText = "Your money: "+UserMoney;
}
   