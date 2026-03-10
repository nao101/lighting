
const bulb = document.getElementById('bulbImg');
const body = document.getElementById('mainBody');


function turnOn() {
   
    bulb.src = "https://www.w3schools.com/js/pic_bulbon.gif";
    
    
    body.classList.add('body-active');
    bulb.classList.add('bulb-active');
}


function turnOff() {
   
    bulb.src = "https://www.w3schools.com/js/pic_bulboff.gif";
    
   
    body.classList.remove('body-active');
    bulb.classList.remove('bulb-active');
}