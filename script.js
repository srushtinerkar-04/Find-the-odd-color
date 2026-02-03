const grid = document.getElementById("grid");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");


// overlay elements
const overlay = document.getElementById("overlay");
const finalScore = document.getElementById("finalScore");
const playAgain = document.getElementById("playAgain");

let score = 0;

restartBtn.addEventListener("click", startGame);
playAgain.addEventListener("click", restartFromOverlay);

startGame();

function startGame() {
  score = 0;
  scoreDisplay.textContent = score;
  overlay.classList.remove("show");
  createGrid();
}

function createGrid() {
  grid.innerHTML = "";

  const baseColor = randomColor();
  const oddIndex = Math.floor(Math.random() * 16);

  for (let i = 0; i < 16; i++) {
    const box = document.createElement("div");
    box.classList.add("box");

    if (i === oddIndex) {
      box.style.backgroundColor = slightlyDifferent(baseColor);
      box.addEventListener("click", correctClick);
    } else {
      box.style.backgroundColor = baseColor;
      box.addEventListener("click", wrongClick);
    }

    grid.appendChild(box);
  }
}

function correctClick() {
  score++;
  scoreDisplay.textContent = score;
  createGrid();
}

function wrongClick() {
  finalScore.textContent = score;
  overlay.classList.add("show");
}

function restartFromOverlay() {
  overlay.classList.remove("show");
  startGame();
}

function randomColor() {
  const r = Math.floor(Math.random() * 200);
  const g = Math.floor(Math.random() * 200);
  const b = Math.floor(Math.random() * 200);
  return `rgb(${r}, ${g}, ${b})`;
}

function slightlyDifferent(color) {
  const values = color.match(/\d+/g).map(Number);
  values[0] += 15;
  return `rgb(${values[0]}, ${values[1]}, ${values[2]})`;
}

const bg = document.querySelector(".animated-bg");

for (let i = 0; i < 35; i++) {
  const p = document.createElement("span");

  const size = Math.random() * 10 + 6;
  const duration = Math.random() * 15 + 10;

  p.style.width = size + "px";
  p.style.height = size + "px";
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = duration + "s";
  p.style.animationDelay = Math.random() * 10 + "s";
  p.style.opacity = Math.random() * 0.6 + 0.2;

  bg.appendChild(p);
}
