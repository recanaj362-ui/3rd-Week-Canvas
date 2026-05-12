var canvas = document.getElementById("myCanvas");
    var star = canvas.getContext("2d");

star.beginPath();
star.moveTo(250, 10);
star.lineTo(220, 90);
star.lineTo(150, 90);
star.lineTo(200, 150);
star.lineTo(170, 230);
star.lineTo(250, 180);
star.lineTo(330, 230);
star.lineTo(300, 150);
star.lineTo(350, 90);
star.lineTo(280, 90);
star.closePath();

star.fillStyle = "purple";
star.fill();

star.lineWidth = 10;
star.strokeStyle();