const min = document.getElementById("min");
const max = document.getElementById("max");
const genBtn = document.getElementById("generate");
const resetBtn = document.getElementById("reset");
const randNumDisplay = document.getElementById("randomNumber");

function genRandNumber(){
    const minValue = parseInt(min.value);
    const maxValue = parseInt(max.value);
    if(isNaN(minValue) || isNaN(maxValue) || minValue>=maxValue){
        alert("enter the valid min and max values");
        return;
    }
    const randNum = Math.floor(Math.random()*(maxValue-minValue+1)) + minValue;
    randNumDisplay.textContent = randNum;
}
function reset(){
    min.value = 1;
    max.value = 100;
    randNumDisplay.textContent = "";
}
genBtn.addEventListener('click',genRandNumber);
resetBtn.addEventListener('click',reset);
