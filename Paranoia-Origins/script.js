const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const snowflakes = [];

class Snowflake {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;

    this.size = Math.random() * 8 + 4;

    this.speedY = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 1;

    this.rotation = Math.random() * Math.PI;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += 0.02;

    if (this.y > canvas.height) {
      this.y = -20;
      this.x = Math.random() * canvas.width;
    }
  }

  draw() {
    ctx.save();

    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);

    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 1;

    // Ninja Star
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, this.size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-2, this.size - 2);
      ctx.lineTo(0, this.size + 4);
      ctx.lineTo(2, this.size - 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}

for (let i = 0; i < 120; i++) {
  snowflakes.push(new Snowflake());
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snowflakes.forEach((flake) => {
    flake.update();
    flake.draw();
  });

  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});