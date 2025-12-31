let InputText = document.getElementById("InputText");
let GenerateBtn = document.getElementById("GenerateBtn");
let qrImg = document.getElementById("qrImg");

function generateQR(){
    if(InputText.value.length > 0){
         qrImg.src =  "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+ InputText.value; 
    }
    else{
        InputText.classList.add('error');
        setTimeout(()=> {
        InputText.classList.add('error');
        },1000);
    }
   
}
GenerateBtn.addEventListener("click",generateQR);