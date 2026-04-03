const number = document.getElementById("counting-num");
const incButton = document.getElementById("increase");
const resButton = document.getElementById("reset");
const decButton = document.getElementById("decrease");

let count = 0;
number.textContent = count;

function increaseCount(){
    count++;
    number.textContent = count;
}

function Reset(){
    count = 0;
    number.textContent = count;
}

function decreaseCount(){
    count--;
    number.textContent = count;
}



incButton.addEventListener("click",increaseCount);
resButton.addEventListener("click",Reset);
decButton.addEventListener("click",decreaseCount);