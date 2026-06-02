const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Global variables
let player = new Player(); // Tạo nhân vật từ class Player
let blocks = [];
let gameState = {
  running: false,
  score: 0,
  cameraY: 0,
  lavaY: 800,
  lavaSpeed: 0.5,
};

let spawnTimer = 0;

// Hàm khởi tạo game
function startGame() {
  gameState.running = true;
  gameState.score = 0;
  gameState.cameraY = 0;
  gameState.lavaY = 800;
  gameState.lavaSpeed = 0.5;

  player.reset();
  blocks = [];
  // Tạo đất nền
  for (let i = 0; i < 10; i++) {
    blocks.push(new Block(i * 50, 600, 50, 50, "#555", false));
  }

  document.getElementById("menu-screen").classList.add("hidden");
  gameLoop();
}

// Hàm sinh gạch
function spawnBlock() {
  let cols = CANVAS_WIDTH / GRID_SIZE;
  let randomCol = Math.floor(Math.random() * cols);
  let x = randomCol * GRID_SIZE;
  let spawnY = gameState.cameraY - 100 - GRID_SIZE;

  // Random màu và loại (đơn giản)
  blocks.push(new Block(x, spawnY, GRID_SIZE, GRID_SIZE, "#ff0055", true));
}

// Game Loop
function gameLoop() {
  if (!gameState.running) return;

  // 1. UPDATE
  player.update(blocks, gameState.lavaY, gameState.cameraY, die);

  spawnTimer++;
  if (spawnTimer > 60) {
    spawnBlock();
    spawnTimer = 0;
  }

  // Update Blocks
  for (let i = blocks.length - 1; i >= 0; i--) {
    blocks[i].update(blocks, player, gameState.lavaY, die);
    if (blocks[i].y > gameState.lavaY + 600) blocks.splice(i, 1);
  }

  // Update Lava & Camera
  gameState.lavaY -= gameState.lavaSpeed;
  gameState.lavaSpeed += 0.0001;

  let targetCamY = player.y - CANVAS_HEIGHT * 0.6;
  if (targetCamY < gameState.cameraY) {
    gameState.cameraY += (targetCamY - gameState.cameraY) * 0.1;
  }

  // Update Score
  let heightScored = Math.floor((600 - player.y) / 10);
  if (heightScored > gameState.score) gameState.score = heightScored;
  document.getElementById("scoreVal").innerText = gameState.score;

  // 2. DRAW
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Rung camera
  let shakeX = 0,
    shakeY = 0;
  if (shakeIntensity > 0) {
    shakeX = (Math.random() - 0.5) * shakeIntensity;
    shakeY = (Math.random() - 0.5) * shakeIntensity;
    shakeIntensity *= 0.9;
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // Vẽ Lava
  ctx.fillStyle = COLOR_LAVA;
  ctx.fillRect(
    0,
    gameState.lavaY - gameState.cameraY,
    CANVAS_WIDTH,
    CANVAS_HEIGHT + 1000
  );

  // Vẽ Blocks & Player
  blocks.forEach((b) => b.draw(ctx, gameState.cameraY));
  player.draw(ctx, gameState.cameraY);

  ctx.restore();

  requestAnimationFrame(gameLoop);
}

function die(reason) {
  gameState.running = false;
  let menu = document.getElementById("menu-screen");
  menu.classList.remove("hidden");
  menu.querySelector("h1").innerText = "GAME OVER";
  menu.querySelector("p").innerText = reason;
}

// Gán biến player vào window để input.js nhìn thấy
window.player = player;
window.gameState = gameState;
