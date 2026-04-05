const board = document.querySelector('.game-board');
const movesDisplay = document.getElementById('moves');
const resetBtn = document.getElementById('reset');

let cards = ['🍎','🍎','🍌','🍌','🍇','🍇','🍓','🍓'];
let flipped = [];
let matched = [];
let moves = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function initGame() {
  board.innerHTML = '';
  moves = 0;
  movesDisplay.textContent = 'Moves: 0';
  matched = [];
  flipped = [];
  shuffle(cards).forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${symbol}</div>
      </div>`;
    card.addEventListener('click', () => flipCard(card, symbol));
    board.appendChild(card);
  });
}

function flipCard(card, symbol) {
  if (flipped.length < 2 && !card.classList.contains('flipped')) {
    card.classList.add('flipped');
    flipped.push({card, symbol});
    if (flipped.length === 2) {
      moves++;
      movesDisplay.textContent = 'Moves: ' + moves;
      checkMatch();
    }
  }
}

function checkMatch() {
  const [first, second] = flipped;
  if (first.symbol === second.symbol) {
    matched.push(first.symbol);
    flipped = [];
    if (matched.length === cards.length/2) {
      setTimeout(() => alert('Bạn đã thắng sau ' + moves + ' moves!'), 500);
    }
  } else {
    setTimeout(() => {
      first.card.classList.remove('flipped');
      second.card.classList.remove('flipped');
      flipped = [];
    }, 1000);
  }
}

resetBtn.addEventListener('click', initGame);
initGame();
