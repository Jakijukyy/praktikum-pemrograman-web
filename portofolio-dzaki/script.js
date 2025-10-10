function showMessage() {
  alert("Semangat Belajar Web");  
}

var i = 0;
var txt = 'Saya Muhammad Dzaki Yoga Pratama';
var speed = 150;

function typeWriter() {
  if (i < txt.length) {
    document.getElementedById("demo").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }  
}

window.onload = function() {
  typeWriter();  
};