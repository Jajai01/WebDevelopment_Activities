let ageUS = document.getElementById("USage");


let button1US = document.getElementById("button1US");
let button2US = document.getElementById("button2US");
let agePost = document.getElementById("agePost");
let GenderPost = document.getElementById("GenderPost"); 
let BMIcalculated = document.getElementById("BMIcalculated"); ;
let btnclose =  document.getElementById("closebtn");


button1US.addEventListener("mousedown",function(){
    let feetUS = document.getElementById("feetUS").value;
    let inchesUSUnit = document.getElementById("inchesUS").value;
    let poundsUS = document.getElementById("poundsUS").value;
    let res = "";
    let USBMI;
    let parFeet = Number.parseInt(feetUS);
    let inchesparse = Number.parseInt(inchesUSUnit);
    let parsepounds = Number.parseInt(poundsUS);
    let inch = (parFeet*12)+inchesparse;
    USBMI = (parsepounds/(inch*inch))*703;
    alert(USBMI);
    function getSelectedRadioValue() {
    const radioButtons = document.getElementsByName('gender');

    for (let i = 0; i < radioButtons.length; i++) {
        if (radioButtons[i].checked) {
            const selectedValue = radioButtons[i].value;
            return selectedValue; 
        }
    }
    return null; 
}
    let remark = document.getElementById("remark");
    if(USBMI < 18.5){
    res = "underweight" ;
    }else if (USBMI > 18.5 && USBMI < 24.9){
    res = "normal weight" ;
    }else if (USBMI > 25.0 && USBMI < 29.9){
    res = "overweight" ;
    }else if (USBMI > 30.0){
    res = "obesity" ;
    }
    remark.innerText += res;
    agePost.innerText +=   ageUS.value ;
    GenderPost.innerText +=  getSelectedRadioValue();
    BMIcalculated.innerText += USBMI.toFixed(2);
    let result =  document.getElementById("result");
    result.style.display = "block";
});

btnclose.onclick = function(){
    let result =  document.getElementById("result");
    result.style.display = "none";
    remark.innerText = "Remark: ";
    agePost.innerText = "Age: ";
    GenderPost.innerText = "Gender: ";
    BMIcalculated.innerText = "BMI: ";
}

let button1Metric = document.getElementById("button1Metric");
let MetricAge = document.getElementById("MetricAge").value;

button1Metric.addEventListener("mousedown",function(){
    let kg = document.getElementById("kg").value;
    let cm = document.getElementById("cm").value;
    let res = "";
    let MetricBMI;
    let parseCM = Number.parseInt(cm);
    let parseKG = Number.parseInt(kg);
    MetricBMI = (parseKG/(parseCM*parseCM))*10000;
    alert(MetricBMI);
    function getSelectedRadioValue() {
    const radioButtons = document.getElementsByName('Metricgender');

    for (let i = 0; i < radioButtons.length; i++) {
        if (radioButtons[i].checked) {
            const selectedValue = radioButtons[i].value;
            return selectedValue; 
        }
    }
    return null; 
}
    let remark = document.getElementById("remark");
    if(MetricBMI < 18.5){
    res = "underweight" ;
    }else if (MetricBMI > 18.5 && MetricBMI < 24.9){
    res = "normal weight" ;
    }else if (MetricBMI > 25.0 && MetricBMI < 29.9){
    res = "overweight" ;
    }else if (MetricBMI > 30.0){
    res = "obesity" ;
    }
    remark.innerText += res;
    agePost.innerText +=   MetricAge.value ;
    GenderPost.innerText +=  getSelectedRadioValue();
    BMIcalculated.innerText += MetricBMI.toFixed(2);
    let result =  document.getElementById("result");
    result.style.display = "block";
});