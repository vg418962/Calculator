const screen = document.getElementById("screen");
const historyList = document.getElementById("history");

function playSound(){

const audio = new Audio(
'https://cdn.pixabay.com/download/audio/2022/03/15/audio_click.mp3'
);

audio.volume = 0.2;
audio.play();
if(navigator.vibrate){
navigator.vibrate(20);
}

}

function append(value){
playSound();
screen.value += value;
}

function clearDisplay(){
playSound();
screen.value = "";
}

function deleteLast(){
playSound();
screen.value = screen.value.slice(0,-1);
}

function square(){
playSound();
screen.value += "**2";
}

function calculate(){

playSound();

try{

let expression = screen.value;

let result = eval(
expression
.replace(/sin\(/g,"Math.sin(")
.replace(/cos\(/g,"Math.cos(")
.replace(/tan\(/g,"Math.tan(")
.replace(/log\(/g,"Math.log10(")
.replace(/ln\(/g,"Math.log(")
.replace(/sqrt\(/g,"Math.sqrt(")
.replace(/\^/g,"**")
);

let item = document.createElement("li");
item.textContent = expression + " = " + result;

historyList.prepend(item);

screen.value = result;

}
catch{
screen.value = "Error";
}

}

function clearHistory(){

playSound();

historyList.innerHTML = "";

}