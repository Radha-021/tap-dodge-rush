const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 350;
canvas.height = 500;

let player = {
  x: canvas.width / 2 - 15,
  y: canvas.height - 40,
  size: 30,
  speed: 5
};

let blocks = [];
let score = 0;
let gameOver = false;

function createBlock() {
  blocks.push({
    x: Math.random() * (canvas.width - 30),
    y: 0,
    size: 30,
    speed: 3 + Math.random() * 2
  });
}

function drawPlayer() {
  ctx.fillStyle = "#22c55e";
  ctx.fillRect(player.x, player.y, player.size, player.size);
}

function drawBlocks() {
  ctx.fillStyle = "#ef4444";
  blocks.forEach(b => {
    ctx.fillRect(b.x, b.y, b.size, b.size);
  });
}

function updateBlocks() {
  blocks.forEach(b => b.y += b.speed);
  blocks = blocks.filter(b => b.y < canvas.height);
}

function detectCollision() {
  blocks.forEach(b => {
    if (
      player.x < b.x + b.size &&
      player.x + player.size > b.x &&
      player.y < b.y + b.size &&
      player.y + player.size > b.y
    ) {
      gameOver = true;
    }
  });
}

function drawScore() {
  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameOver) {
    drawPlayer();
    drawBlocks();
    updateBlocks();
    detectCollision();
    drawScore();

    score++;
    requestAnimationFrame(gameLoop);
  } else {
    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText("GAME OVER", 90, 200);
    ctx.fillText("Score: " + score, 110, 240);
    ctx.fillText("Refresh to Play Again", 60, 280);
  }
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && player.x > 0) {
    player.x -= player.speed;
  }
  if (e.key === "ArrowRight" && player.x < canvas.width - player.size) {
    player.x += player.speed;
  }
});

canvas.addEventListener("touchstart", e => {
  let touchX = e.touches[0].clientX;
  if (touchX < window.innerWidth / 2) {
    player.x -= player.speed * 5;
  } else {
    player.x += player.speed * 5;
  }
});

setInterval(createBlock, 1000);
gameLoop();
