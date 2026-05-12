const canvas = document.getElementById('myCanvas');
const act1 = canvas.getContext('2d');

act1.beginPath();
act1.moveTo(100, 10);
act1.lineTo(100,300);
act1.lineTo(300,300);

act1.lineWidth = 80;
act1.strokeStyle = "purple";
act1.stroke();