


function addNumber(){
     return x+y;
}

let sum = addNumber(5,9);

document.getElementById('gr').innerHTML= sum;


function toCelsius(fahrenheit){
  let newValue =  (5/9)*(3);
//let celsiusValue= toCelsius(94);
window.alert("The value is  " + newValue)
}




const text = "D-TECH HUB";
let index = 0;

function type(){
  if(index < text.length){
    document.getElementById("typing").innerHTML +=text.charAt(index);
    index++;
    setTimeout(type,100);
  }
}
