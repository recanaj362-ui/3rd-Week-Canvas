
const canvas = document.getElementById('myCanvas');
const act2 = canvas.getContext('2d');


act2.moveTo(150, 0);
act2.lineTo(250,150);
act2.lineTo(150,300);
act2.lineTo(50,150);
act2.closePath();

act2.fillStyle = "purple";
act2.fill();

act2.lineWidth = 10;
act2.strokeStyle = "black";
act2.stroke();
