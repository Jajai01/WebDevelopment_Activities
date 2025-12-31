let InputValue = document.querySelector(".container input");
let btn = document.querySelector(".container button");
let answer = document.getElementById("answer");


btn.addEventListener("click",function(){
    let valid = true;
    if(InputValue.value ==='' ){
        alert("Input some value!");
        valid = false;
    }else if(containsSpecialChars(InputValue.value)){
        alert("Remove special character!");
        valid = false;
    }else if(valid){
         Checker();
    }
});

function Checker(){
         let val =  InputValue.value.replaceAll(" ", "").toLowerCase();
         let len = InputValue.value.length -1;
         let j = InputValue.value.length;
        for(let i = 0; i < j ; i++){
            if(val[i] === val[len]){
                len--;
            }else{
               answer.textContent = "Not a palindrome" ;
               return;
            }
        }
    
        answer.textContent ="Palindrome";

        
    }


    function containsSpecialChars(str) {
      const specialCharsRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
      return specialCharsRegex.test(str);
 }