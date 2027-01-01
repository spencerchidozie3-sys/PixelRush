const games = [
  { id: "neon-drift", name: "Neon Drift", category: "arcade", label: "ARCADE", rating: "4.9", players: "1.2k", description: "Dodge the glow. Chase the rush. One more run.", image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=720&q=85", type: "runner" },
  { id: "pixel-breaker", name: "Pixel Breaker", category: "arcade", label: "CLASSIC", rating: "4.8", players: "986", description: "Bounce through the blocks and clear the board.", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=720&q=85", type: "breaker" },
  { id: "starfall", name: "Starfall", category: "action", label: "ACTION", rating: "4.7", players: "842", description: "The sky is falling. Good thing you're quick.", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=720&q=85", type: "dodge" },
  { id: "orbit-bloom", name: "Orbit Bloom", category: "chill", label: "NEW", rating: "4.9", players: "413", description: "A tiny, peaceful corner of a giant universe.", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=720&q=85", type: "garden" },
  { id: "cyber-dash", name: "Cyber Dash", category: "action", label: "FAST-PACED", rating: "4.6", players: "761", description: "Keep moving. The city won't wait for you.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=720&q=85", type: "runner" },
  { id: "tiny-tactics", name: "Tiny Tactics", category: "puzzle", label: "PUZZLE", rating: "4.8", players: "529", description: "Think one step ahead. Then make it count.", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=720&q=85", type: "breaker" },
  { id: "comet-chaser", name: "Comet Chaser", category: "action", label: "ACTION", rating: "4.7", players: "638", description: "Catch the comet. Don't catch the asteroids.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=720&q=85", type: "shooter" },
  { id: "slow-morning", name: "Slow Morning", category: "chill", label: "COZY", rating: "4.9", players: "392", description: "Take a breath. Watch your little garden grow.", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=720&q=85", type: "garden" }
];

const grid = document.querySelector("#games-grid");
const searchInput = document.querySelector("#game-search");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
let activeCategory = "all";
let lastFocusedElement;

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleGames = games.filter((game) => {
    const matchesCategory = activeCategory === "all" || game.category === activeCategory;
    const matchesSearch = `${game.name} ${game.description} ${game.category} ${game.label}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  grid.innerHTML = visibleGames.map((game, index) => `
    <article class="game-card" style="animation-delay:${index * 35}ms">
      <div class="game-image">
        <img src="${game.image}" alt="" loading="lazy">
        <span class="game-badge">${game.label}</span>
      </div>
      <div class="game-info">
        <div class="game-meta"><span>${game.category.toUpperCase()}</span><span><span class="meta-star">★</span>${game.rating} <span aria-hidden="true">·</span> ${game.players} playing</span></div>
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        <button class="card-play" type="button" data-play="${game.id}" aria-label="Play ${game.name}">Play now <span>↗</span></button>
      </div>
    </article>`).join("");
  resultCount.textContent = `${visibleGames.length} ${visibleGames.length === 1 ? "game" : "games"} to play`;
  emptyState.hidden = visibleGames.length > 0;
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-chip.selected")?.classList.remove("selected");
    button.classList.add("selected");
    activeCategory = button.dataset.category;
    renderGames();
  });
});
searchInput.addEventListener("input", renderGames);
document.querySelector("#clear-filters").addEventListener("click", () => {
  activeCategory = "all";
  searchInput.value = "";
  document.querySelectorAll(".filter-chip").forEach((button) => button.classList.toggle("selected", button.dataset.category === "all"));
  renderGames();
});
renderGames();
document.querySelector("#copyright-year").textContent = new Date().getFullYear();

let installPrompt;
const installButton = document.querySelector("#install-button");
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  installButton.hidden = true;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("PixelRush offline support could not be enabled.", error);
    });
  });
}

const nav = document.querySelector(".main-nav");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((section) => navObserver.observe(section));

const modal = document.querySelector("#game-modal");
const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");
const overlay = document.querySelector("#game-overlay");
const scoreDisplay = document.querySelector("#score-value");
const keys = new Set();
const world = { running: false, frame: 0, score: 0, type: "runner", playerX: 400, playerY: 365, velocityY: 0, objects: [], bullets: [], bricks: [], ballX: 400, ballY: 290, ballVX: 4, ballVY: -4, paddleX: 350, lastTime: 0 };
let animationId;
let selectedGame;

const gameHelp = {
  runner: ["Jump over the incoming blocks. Press Space, ↑, or tap the jump button.", "← → move · Space jump"],
  breaker: ["Move your paddle and keep the ball in play. Clear every block.", "← → move paddle · Space serve"],
  dodge: ["Move left and right to avoid the falling asteroids. How long can you last?", "← → move · A / D also work"],
  shooter: ["Move and fire at incoming asteroids. Press Space or tap the jump button to shoot.", "← → move · Space fire"],
  garden: ["Catch the falling stars to help your little garden grow. Move beneath them.", "← → move · catch the stars"]
};

function roundedRect(x, y, width, height, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function drawBackdrop() {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#17182d");
  gradient.addColorStop(1, "#0b0d17");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(191,170,255,.1)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
  for (let y = 0; y < canvas.height; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
  for (let i = 0; i < 25; i += 1) {
    const x = (i * 137 + 29) % canvas.width;
    const y = (i * 79 + 17) % canvas.height;
    ctx.fillStyle = i % 3 === 0 ? "rgba(199,255,84,.8)" : "rgba(237,231,255,.6)";
    ctx.fillRect(x, y, i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
  }
}

function drawPlayer() {
  ctx.save();
  ctx.shadowColor = "#c7ff54";
  ctx.shadowBlur = 20;
  if (world.type === "runner") {
    roundedRect(world.playerX - 15, world.playerY - 28, 30, 31, 6, "#c7ff54");
    roundedRect(world.playerX - 8, world.playerY - 41, 16, 17, 5, "#e6ffb5");
    ctx.fillStyle = "#20221b";
    ctx.fillRect(world.playerX - 8, world.playerY - 14, 5, 5);
    ctx.fillRect(world.playerX + 4, world.playerY - 14, 5, 5);
  } else if (world.type === "shooter") {
    ctx.fillStyle = "#c7ff54";
    ctx.beginPath(); ctx.moveTo(world.playerX, world.playerY - 28); ctx.lineTo(world.playerX - 20, world.playerY + 17); ctx.lineTo(world.playerX, world.playerY + 9); ctx.lineTo(world.playerX + 20, world.playerY + 17); ctx.closePath(); ctx.fill();
  } else {
    roundedRect(world.playerX - 18, world.playerY - 19, 36, 38, 7, "#c7ff54");
    ctx.fillStyle = "#25251d"; ctx.fillRect(world.playerX - 9, world.playerY - 5, 5, 5); ctx.fillRect(world.playerX + 4, world.playerY - 5, 5, 5);
  }
  ctx.restore();
}

function updateGame(delta) {
  const step = Math.min(delta / 16.67, 2);
  world.frame += step;
  world.score += step * (world.type === "garden" ? .3 : .5);
  const movingLeft = keys.has("ArrowLeft") || keys.has("a");
  const movingRight = keys.has("ArrowRight") || keys.has("d");
  const speed = world.type === "dodge" ? 6 : 5;
  if (movingLeft) world.playerX -= speed * step;
  if (movingRight) world.playerX += speed * step;
  world.playerX = Math.max(22, Math.min(canvas.width - 22, world.playerX));

  if (world.type === "runner") {
    world.velocityY += .58 * step;
    world.playerY += world.velocityY * step;
    if (world.playerY > 365) { world.playerY = 365; world.velocityY = 0; }
    if (world.frame % 62 < step) world.objects.push({ x: canvas.width + 20, y: 368, size: 26 + Math.random() * 16 });
    world.objects.forEach((object) => { object.x -= (4.4 + world.score / 1100) * step; });
    world.objects = world.objects.filter((object) => object.x > -40);
    if (world.objects.some((object) => Math.abs(object.x - world.playerX) < object.size * .65 + 10 && world.playerY > 365 - object.size)) endGame();
    ctx.fillStyle = "rgba(199,255,84,.3)"; ctx.fillRect(0, 392, canvas.width, 2);
    world.objects.forEach((object) => { ctx.save(); ctx.shadowColor = "#ff63bd"; ctx.shadowBlur = 18; roundedRect(object.x, object.y - object.size, object.size, object.size, 5, "#ff63bd"); ctx.restore(); });
    drawPlayer();
  } else if (world.type === "breaker") {
    world.paddleX = Math.max(0, Math.min(canvas.width - 100, world.playerX - 50));
    if (world.frame < 2) world.ballX = world.paddleX + 50;
    world.ballX += world.ballVX * step; world.ballY += world.ballVY * step;
    if (world.ballX < 10 || world.ballX > canvas.width - 10) world.ballVX *= -1;
    if (world.ballY < 10) world.ballVY *= -1;
    if (world.ballY > 382 && world.ballY < 404 && world.ballX > world.paddleX - 2 && world.ballX < world.paddleX + 102) { world.ballVY = -Math.abs(world.ballVY); world.ballVX += (world.ballX - world.paddleX - 50) * .035; }
    if (world.ballY > canvas.height) endGame();
    world.bricks.forEach((brick) => {
      if (brick.live && world.ballX > brick.x && world.ballX < brick.x + brick.w && world.ballY > brick.y && world.ballY < brick.y + brick.h) { brick.live = false; world.ballVY *= -1; world.score += 60; }
      if (brick.live) roundedRect(brick.x, brick.y, brick.w - 5, brick.h - 5, 3, brick.color);
    });
    if (world.bricks.every((brick) => !brick.live)) endGame(true);
    ctx.save(); ctx.shadowColor = "#c7ff54"; ctx.shadowBlur = 15; roundedRect(world.paddleX, 390, 100, 11, 6, "#c7ff54"); ctx.beginPath(); ctx.arc(world.ballX, world.ballY, 8, 0, Math.PI * 2); ctx.fillStyle = "#fff7bf"; ctx.fill(); ctx.restore();
  } else {
    const falling = world.type === "dodge" || world.type === "garden";
    const interval = world.type === "shooter" ? 52 : 43;
    if (world.frame % interval < step) world.objects.push({ x: 26 + Math.random() * (canvas.width - 52), y: -25, size: 11 + Math.random() * 15, phase: Math.random() * 6 });
    world.objects.forEach((object) => { object.y += (world.type === "garden" ? 2.3 : 3.2 + world.score / 1800) * step; object.x += Math.sin(world.frame / 20 + object.phase) * .55 * step; });
    world.objects = world.objects.filter((object) => object.y < canvas.height + 30);
    if (world.type === "shooter") {
      if (keys.has(" ") && world.frame % 11 < step) world.bullets.push({ x: world.playerX, y: world.playerY - 25 });
      world.bullets.forEach((bullet) => { bullet.y -= 7 * step; });
      world.bullets = world.bullets.filter((bullet) => bullet.y > -10);
      world.objects.forEach((object) => {
        const hit = world.bullets.findIndex((bullet) => Math.hypot(object.x - bullet.x, object.y - bullet.y) < object.size + 5);
        if (hit >= 0) { world.objects.splice(world.objects.indexOf(object), 1); world.bullets.splice(hit, 1); world.score += 30; }
      });
      world.bullets.forEach((bullet) => { ctx.fillStyle = "#c7ff54"; ctx.fillRect(bullet.x - 2, bullet.y, 4, 12); });
    }
    world.objects.forEach((object) => {
      const color = world.type === "garden" ? "#c7ff54" : "#ff63bd";
      ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 14; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(object.x, object.y, object.size, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = `${object.size}px sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(world.type === "garden" ? "✦" : "✧", object.x, object.y + 1); ctx.restore();
      if (Math.hypot(object.x - world.playerX, object.y - world.playerY) < object.size + 20) {
        if (world.type === "garden") { world.score += 120; object.y = canvas.height + 50; }
        else endGame();
      }
    });
    drawPlayer();
  }
  scoreDisplay.textContent = String(Math.floor(world.score)).padStart(4, "0");
}

function renderFrame(time) {
  if (!world.running) return;
  const delta = world.lastTime ? time - world.lastTime : 16.67;
  world.lastTime = time;
  drawBackdrop();
  updateGame(delta);
  if (world.running) animationId = requestAnimationFrame(renderFrame);
}

function startGame() {
  cancelAnimationFrame(animationId);
  Object.assign(world, { running: true, frame: 0, score: 0, playerX: canvas.width / 2, playerY: 365, velocityY: 0, objects: [], bullets: [], bricks: [], ballX: canvas.width / 2, ballY: 290, ballVX: 4, ballVY: -4, paddleX: canvas.width / 2 - 50, lastTime: 0 });
  if (world.type === "breaker") {
    const colors = ["#c7ff54", "#ff63bd", "#a78bfa", "#72c9ff"];
    for (let row = 0; row < 4; row += 1) for (let col = 0; col < 10; col += 1) world.bricks.push({ x: 28 + col * 75, y: 48 + row * 31, w: 69, h: 22, color: colors[row], live: true });
  }
  overlay.classList.add("hidden");
  scoreDisplay.textContent = "0000";
  animationId = requestAnimationFrame(renderFrame);
}

function endGame(won = false) {
  if (!world.running) return;
  world.running = false;
  cancelAnimationFrame(animationId);
  document.querySelector("#overlay-title").textContent = won ? "Board cleared!" : "Run over!";
  document.querySelector("#overlay-copy").textContent = `You scored ${Math.floor(world.score)} points. Go again?`;
  document.querySelector("#start-game").innerHTML = 'Play again <span>↗</span>';
  overlay.classList.remove("hidden");
}

function openGame(gameId) {
  selectedGame = games.find((game) => game.id === gameId) || games[0];
  lastFocusedElement = document.activeElement;
  world.type = selectedGame.type;
  document.querySelector("#modal-title").textContent = selectedGame.name;
  document.querySelector("#game-instructions").textContent = gameHelp[world.type][0];
  document.querySelector("#control-hint").textContent = gameHelp[world.type][1];
  document.querySelector("#overlay-title").textContent = "Ready to play?";
  document.querySelector("#overlay-copy").textContent = "Make this run count.";
  document.querySelector("#start-game").innerHTML = 'Start game <span>↗</span>';
  overlay.classList.remove("hidden");
  drawBackdrop();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}

function closeGame() {
  world.running = false;
  cancelAnimationFrame(animationId);
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  keys.clear();
  lastFocusedElement?.focus();
}

document.addEventListener("click", (event) => {
  const playButton = event.target.closest("[data-play]");
  if (playButton) openGame(playButton.dataset.play);
});
document.querySelector("#start-game").addEventListener("click", startGame);
document.querySelector(".modal-close").addEventListener("click", closeGame);
modal.querySelector("[data-close-modal]").addEventListener("click", closeGame);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeGame();
  if (modal.classList.contains("open") && ["ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
  if (modal.classList.contains("open")) keys.add(event.key === " " ? " " : event.key.toLowerCase().startsWith("arrow") ? event.key : event.key.toLowerCase());
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.focus(); document.querySelector("#games").scrollIntoView(); }
});
document.addEventListener("keyup", (event) => keys.delete(event.key === " " ? " " : event.key.toLowerCase().startsWith("arrow") ? event.key : event.key.toLowerCase()));
document.querySelectorAll("[data-control]").forEach((button) => {
  const control = button.dataset.control;
  const key = control === "left" ? "ArrowLeft" : control === "right" ? "ArrowRight" : world.type === "runner" ? "ArrowUp" : " ";
  button.addEventListener("pointerdown", (event) => { event.preventDefault(); if (world.type === "runner" && control === "jump" && world.playerY >= 365) world.velocityY = -12; else keys.add(key); });
  ["pointerup", "pointerleave", "pointercancel"].forEach((type) => button.addEventListener(type, () => keys.delete(key)));
});
canvas.addEventListener("pointerdown", (event) => {
  if (!world.running) return;
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * canvas.width;
  if (world.type === "runner" && world.playerY >= 365) world.velocityY = -12;
  else if (world.type === "shooter") keys.add(" ");
  else world.playerX = x;
});
canvas.addEventListener("pointerup", () => keys.delete(" "));
canvas.addEventListener("pointerleave", () => keys.delete(" "));
canvas.addEventListener("touchmove", (event) => event.preventDefault(), { passive: false });
