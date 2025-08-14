const body =document.querySelector("body")
const leftcolor =document.querySelector("#left-color")
const rightcolor =document.querySelector("#right-color")
const header =document.querySelector("h1")
const lightmode =document.querySelector("#light")
const darkmode =document.querySelector("#dark")



function changebackgroundcolor() {
    body.style.background=`linear-gradient(to right,${leftcolor.value},${rightcolor.value})`;
    header.style.color=`rgba(0,0,0,0.4);`;
}
function changemodetolight() {
    body.style.background="#fff";
    header.style.color="#2d2d2d";
}
function changemodetodark() {
    body.style.background="#2d2d2d";
    header.style.color="#fff";
    
}



lightmode.addEventListener("click",changemodetolight);
darkmode.addEventListener("click",changemodetodark);
leftcolor.addEventListener("input",changebackgroundcolor);
rightcolor.addEventListener("input",changebackgroundcolor);
