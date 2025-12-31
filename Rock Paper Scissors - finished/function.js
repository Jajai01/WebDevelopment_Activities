let startBtn = document.getElementById("startBtn");
let restartBtn = document.getElementById("restartBtn");
let userChoice;
let randomChoice ;

 let result = document.getElementById("result");
let pics = document.querySelectorAll(".pics button");
let indicatorComputer = document.getElementById("indicatorComputer");
  let indicatorUser = document.getElementById("indicatorUser");
  let compDiv = document.getElementById("compDiv");
  let imgOfComp;
startBtn.addEventListener("click", function(){
    startBtn.disabled = true;
    if(startBtn.disabled){
    startBtn.style.backgroundColor = "red";
    }
    handleUserPick();    

});
 function handleUserPick (){
        pics.forEach(function(value,index,array){
        value.addEventListener("click",function (){
            if(index === 0){
                userChoice = "scissors";
                 array[0].disabled = true;
                 array[1].disabled = true;
                 array[2].disabled = true;
            }else if(index === 1){
                userChoice = "rock";
                 array[0].disabled = true;
                 array[1].disabled = true;
                 array[2].disabled = true;
            }else if(index === 2){
                userChoice = "paper";
                 array[0].disabled = true;
                 array[1].disabled = true;
                 array[2].disabled = true;
                 
            }
    });
    });
    setTimeout(ComputersChoice,3000);
    setTimeout(displayResult,4000);
 }
function userPickDisplay(){
        indicatorUser.textContent +=  userChoice;
}

function ComputersChoice(){
         randomChoice = Math.floor(Math.random()*3+1);
        let picOfComp;
        imgOfComp = document.createElement("img");
        if(randomChoice === 1){
               picOfComp = "scissors.jpg"; 
               indicatorComputer.textContent += " scissors";
            }else if(randomChoice === 2){
               picOfComp = "rock.jpg"; 
               indicatorComputer.textContent += " rock";
            }else if(randomChoice === 3){
               picOfComp = "paper.jpg"; 
               indicatorComputer.textContent += " paper";
            }
            imgOfComp.setAttribute("src",picOfComp);
            compDiv.append(imgOfComp);

             userPickDisplay();

}

function displayResult(){
    if(userChoice === "scissors"  && randomChoice === 2){
        result.innerHTML = "Computer Wins!";
        result.style.color = "red";
    }else if(userChoice === "scissors"  && randomChoice === 3){
        result.innerHTML = "User Wins!";
        result.style.color = "green";
    }else if(userChoice === "rock"  && randomChoice === 1){
        result.innerHTML = "User Wins!";
        result.style.color = "green";
    }else if(userChoice === "scissors"  && randomChoice === 1){
        result.innerHTML = "Draw!";
    }else if(userChoice === "rock"  && randomChoice === 3){
        result.innerHTML = "Computer Wins!";
        result.style.color = "red";
    }else if(userChoice === "rock"  && randomChoice === 2){
        result.innerHTML = "Draw!";
    }else if(userChoice === "paper"  && randomChoice === 1){
        result.innerHTML = "Computer Wins!";
        result.style.color = "red";
    }else if(userChoice === "paper"  && randomChoice === 2){
        result.innerHTML = "User Wins!";
        result.style.color = "green";
    }else if(userChoice === "paper"  && randomChoice === 3){
        result.innerHTML = "Draw!";
    }
}

restartBtn.addEventListener("click",function(){
    startBtn.disabled = false;
    startBtn.style.backgroundColor = "green";
     pics.forEach(function(value,){
       value.disabled = false;
    });
    indicatorUser.textContent = "Your pick: ";
    indicatorComputer.textContent = "Computer's pick:";
    result.textContent =  "";
    compDiv.removeChild(imgOfComp);
    randomChoice = null;
    pics.forEach(function(value){
        value.removeEventListener("click",handleUserPick );
    });
});

