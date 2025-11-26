let button = document.querySelector('#butt');
function randomcolor(){
    let red = Math.floor(Math.random() * 255);
let green = Math.floor(Math.random() * 255);
let blue = Math.floor(Math.random() * 255);
let rgb = `rgb(${red},${green},${blue})`;
return rgb;
}
button.addEventListener ('click', function (){
   let rgb = randomcolor();
    document.querySelector("#ColorText").innerText = rgb;
    document.querySelector("#ColorBox").style.backgroundColor = rgb;
console.log("button in");
})
