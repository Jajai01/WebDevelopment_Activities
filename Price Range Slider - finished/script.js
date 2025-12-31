let rangeInput = document.querySelectorAll(".range-input input");
let minmax = document.querySelectorAll(".container input");
const progress = document.querySelector("#progress");

let priceGap = 1000;

rangeInput.forEach(input =>{
    input.addEventListener("input", ()=>{
        let minVal = parseInt(rangeInput[0].value);
        let maxVal = parseInt(rangeInput[1].value);
        minmax[0].value = minVal;
        minmax[1].value = maxVal;

        if(maxVal - minVal < priceGap){
            if(e.target.className === "range-min"){
                rangeInput[0].value  = maxVal - priceGap;
            }else{
                rangeInput[1].value  = minVal + priceGap;
            }
        }else{
            progress.style.left = (minVal/rangeInput[0].max) * 100 + "%";
            progress.style.right = 100 - (maxVal/rangeInput[1].max) * 100 + "%";
        }
      
    });
});
