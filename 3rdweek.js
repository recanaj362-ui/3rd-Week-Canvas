var canvas = document.getElementById("myCanvas");
var line = canvas.getContext('2d');

// action
line.moveTo(160, 130);
line.lineTo(75, 200);
line.lineTo(160, 275); 
line.lineTo( 250, 230);
line.closePath();

//status
line.lineWidth = 10;
line.strokeStyle = "#be17be";
line.fillStyle = "#09010e";
line.fill();
line.stroke();
