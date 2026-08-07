// The 8 emoji pairs we'll use (16 cards total = 8 pairs)
const emojiList = ["🐶", "🐱", "🦊", "🐼", "🐸", "🦁", "🐵", "🐷"];

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const timerEl = document.getElementById("timer");
const pairsFoundEl = document.getElementById("pairsFound");
const restartBtn = document.getElementById("restartBtn");
const winMessage = document.getElementById("winMessage");
const winStats = document.getElementById("winStats");
const playAgainBtn = document.getElementById("playAgainBtn");

let cards = [];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let seconds = 0;
let timerInterval = null;
let boardLocked = false;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function startGame() {
  matchedCount = 0;
  moves = 0;
  seconds = 0;
  flippedCards = [];
  boardLocked = false;
  movesEl.textContent = 0;
  timerEl.textContent = 0;
  pairsFoundEl.textContent = 0;
  winMessage.classList.add("hidden");

  clearInterval(timerInterval);
  timerInterval = null;

  cards = shuffle([...emojiList, ...emojiList]);

  board.innerHTML = "";
  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.index = index;
    card.dataset.emoji = emoji;

    card.innerHTML = `
      <div class="card-inner card-front">?</div>
      <div class="card-inner card-back">${emoji}</div>
    `;

    card.addEventListener("click", () => handleCardClick(card));
    board.appendChild(card);
  });
}

function handleCardClick(card) {
  if (boardLocked) return;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

  if (!timerInterval) {
    timerInterval = setInterval(() => {
      seconds++;
      timerEl.textContent = seconds;
    }, 1000);
  }

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesEl.textContent = moves;
    boardLocked = true;

    const [first, second] = flippedCards;

    if (first.dataset.emoji === second.dataset.emoji) {
      first.classList.add("matched");
      second.classList.add("matched");
      matchedCount++;
      pairsFoundEl.textContent = matchedCount;
      flippedCards = [];
      boardLocked = false;

      if (matchedCount === emojiList.length) {
        endGame();
      }
    } else {
      setTimeout(() => {
        first.classList.remove("flipped");
        second.classList.remove("flipped");
        flippedCards = [];
        boardLocked = false;
      }, 800);
    }
  }
}

function endGame() {
  clearInterval(timerInterval);
  winStats.textContent = `You finished in ${moves} moves and ${seconds} seconds!`;
  winMessage.classList.remove("hidden");
}

restartBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

startGame();
