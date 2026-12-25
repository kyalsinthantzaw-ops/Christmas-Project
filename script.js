const canvas = document.getElementById("christmasTree");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

const stars = [];
let rotation = 0;
let pulse = 0;

    // Multiple rows create ribbon width
   for (let i = 0; i < 250; i++) {

    let t = Math.random();

    // Five spiral turns
    let angle = t * Math.PI * 10;

    // Cone shape
    let radius = 15 + t * 130;

    let baseY = centerY - 150 + t * 300;

    // Random position across the ribbon
    let across = Math.random() * 2 - 1;
    let side = across * 12;

    let x = Math.cos(angle) * (radius + side);
    let z = Math.sin(angle) * (radius + side);
    let y = baseY + across * 12;

    stars.push({
        x: x,
        y: y,
        z: z,

        size: Math.random() * 1.5 + 1.5,

        color: ["#E63946", "#FF758F", "#FFC2D1"][
    Math.floor(Math.random() * 3)
]
    });
}

 // Close the for loop here!
function drawStar(cx, cy, spikes, outerRadius, innerRadius) {

    let starRotation = Math.PI / 2 * 3;
    let x;
    let y;

    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes; i++) {

        x = cx + Math.cos(starRotation) * outerRadius;
        y = cy + Math.sin(starRotation) * outerRadius;
        ctx.lineTo(x, y);
        starRotation += step;

        x = cx + Math.cos(starRotation) * innerRadius;
        y = cy + Math.sin(starRotation) * innerRadius;
        ctx.lineTo(x, y);
        starRotation += step;
    }

    ctx.closePath();
    ctx.fill();
}
function drawHeart(x, y, size) {

    ctx.beginPath();

    ctx.moveTo(x, y);

    ctx.bezierCurveTo(
        x - size, y - size,
        x - size * 1.5, y + size / 3,
        x, y + size
    );

    ctx.bezierCurveTo(
        x + size * 1.5, y + size / 3,
        x + size, y - size,
        x, y
    );

    ctx.fill();
}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    rotation += 0.01;
    pulse += 0.05;

    stars.forEach(star => {

        let rotatedX =
            star.x * Math.cos(rotation) -
            star.z * Math.sin(rotation);

        let rotatedZ =
            star.x * Math.sin(rotation) +
            star.z * Math.cos(rotation);

        let scale = 300 / (300 + rotatedZ);

        let x = centerX + rotatedX * scale;
        let y = centerY + (star.y - centerY) * scale;

        let size = star.size * scale;

       ctx.fillStyle = star.color;
       ctx.shadowColor = star.color;
        ctx.shadowBlur = 15;

       let heartbeat = 1 + Math.sin(pulse) * 0.2;

drawHeart(x, y, size * 1.5 * heartbeat);

    });
let twinkle = (Math.sin(pulse * 2) + 1) / 2;

ctx.save();


ctx.shadowColor = "#FFFFFF";
ctx.shadowBlur = 45 + twinkle * 65;


ctx.fillStyle = "#FF1744";

let bigHeartbeat = 1 + Math.sin(pulse) * 0.15;

drawHeart(
    centerX,
    centerY - 165,
    22 * bigHeartbeat
);


ctx.shadowColor = "#FFFFFF";
ctx.shadowBlur = 35;
ctx.fillStyle = "#FFFFFF";

drawHeart(
    centerX - 5,
    centerY - 170,
    5 + twinkle * 2
);

ctx.restore();
ctx.shadowBlur = 0;

requestAnimationFrame(animate);
}

animate();