function calculateOutput() {

let band1 = Number(document.getElementById("band1").value);

let band2 = Number(document.getElementById("band2").value);

let multiplier = Number(document.getElementById("multiplier").value);

let tolerance = document.getElementById("tolerance").value;

let resistance = (band1 * 10 + band2) * multiplier;

let result = "";

if(resistance >= 1000000){

result = (resistance/1000000) + " MΩ";

}
else if(resistance >=1000){

result = (resistance/1000) + " kΩ";

}
else{

result = resistance + " Ω";

}

document.getElementById("result").innerHTML =
"Resistance = " + result + " " + tolerance;

}

function updateBands(){

let b1=document.getElementById("band1");

let b2=document.getElementById("band2");

let b3=document.getElementById("multiplier");

let color1=b1.options[b1.selectedIndex].dataset.color;

let color2=b2.options[b2.selectedIndex].dataset.color;

let color3=b3.options[b3.selectedIndex].dataset.color;

document.getElementById("c1").style.background=color1;

document.getElementById("c2").style.background=color2;

document.getElementById("c3").style.background=color3;
let t = document.getElementById("tolerance");

let color4 = t.options[t.selectedIndex].dataset.color;

document.getElementById("c4").style.background = color4;
}

window.onload=function(){

updateBands();

}
function resetCalculator() {

    document.getElementById("band1").selectedIndex = 0;
    document.getElementById("band2").selectedIndex = 0;
    document.getElementById("multiplier").selectedIndex = 0;
    document.getElementById("tolerance").selectedIndex = 0;

    document.querySelector("h2").innerHTML = "Result";
}