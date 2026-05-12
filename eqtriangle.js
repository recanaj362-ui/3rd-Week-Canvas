var canvas = document.getElementById("myCanvas");
var eqtriangle = canvas.getContext("2d");

function drawTriangle() {
eqtriangle.clearRect(0, 0, canvas.width, canvas.height);

eqtriangle.fillStyle = "#969191";
eqtriangle.fillRect(0, 0, canvas.width, canvas.height);

let height = 200 * Math.cos(Math.PI / 6);

eqtriangle.beginPath();
eqtriangle.moveTo(100, 300);
eqtriangle.lineTo(300,300);
eqtriangle.lineTo(200, 300 - height);
eqtriangle.closePath();

// the outline
eqtriangle.lineWidth = 10;
eqtriangle.strokeStyle = '#666666';
eqtriangle.stroke();

// the fill color
eqtriangle.fillStyle = "#FFCC00";
eqtriangle.fill();
}
drawTriangle();