var canvas = document.getElementById("myCanvas");
   var context = canvas.getContext("2d");

context.beginPath();
context.moveTo(100, 100);
context.lineTo(200, 300);
context.lineTo(300, 100);
context.closePath();

// the outline
context.lineWidth = 10;
context.strokeStyle = '#030f0f';
context.stroke();

// the fill color
context.fillStyle = "#530f80f3";
context.fill();