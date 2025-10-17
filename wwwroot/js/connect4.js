document.addEventListener('DOMContentLoaded', () => {
  const ROWS = 6;
  const COLS = 7;

  const boardEl = document.getElementById('board');
  const statusEl = document.getElementById('status');
  const resetBtn = document.getElementById('resetBtn');
  const playerCountEl = document.getElementById('playerCount');

  let board = createEmptyBoard(); // 0 empty, 1..N players
  let current = 1;
  let gameOver = false;
  let playerCount = parseInt(playerCountEl?.value || '2', 10);
  const playerClasses = ['p1','p2','p3','p4'];
  let highlightedCol = null;

  function createEmptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  }

  function createBoardDom() {
    boardEl.innerHTML = '';
    boardEl.style.display = 'grid';
    boardEl.style.gridTemplateColumns = `repeat(${COLS}, var(--cf-cell))`;
    boardEl.style.gridTemplateRows = `repeat(${ROWS}, var(--cf-cell))`;
    boardEl.style.gap = 'var(--cf-gap)';

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'cell';
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        cell.setAttribute('aria-label', `Row ${r + 1}, Column ${c + 1}`);
        boardEl.appendChild(cell);
      }
    }
  }

  function renderBoard() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        renderCell(r, c);
      }
    }
  }

  function renderCell(r, c) {
    const idx = r * COLS + c;
    const cellEl = boardEl.children[idx];
    cellEl.classList.remove('p1', 'p2', 'p3', 'p4');
    const value = board[r][c];
    if (value >= 1 && value <= playerClasses.length) {
      cellEl.classList.add(playerClasses[value - 1]);
    }
  }

  function isDraw() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (board[r][c] === 0) return false;
      }
    }
    return true;
  }

  function countDirection(r, c, dr, dc, player) {
    let count = 0;
    while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
      count++;
      r += dr;
      c += dc;
    }
    return count;
  }

  function checkWin(r, c, player) {
    // Horizontal
    if (countDirection(r, c, 0, 1, player) + countDirection(r, c, 0, -1, player) - 1 >= 4) return true;
    // Vertical
    if (countDirection(r, c, 1, 0, player) + countDirection(r, c, -1, 0, player) - 1 >= 4) return true;
    // Diagonal down-right / up-left
    if (countDirection(r, c, 1, 1, player) + countDirection(r, c, -1, -1, player) - 1 >= 4) return true;
    // Diagonal down-left / up-right
    if (countDirection(r, c, 1, -1, player) + countDirection(r, c, -1, 1, player) - 1 >= 4) return true;
    return false;
  }

  function dropDisc(col) {
    if (gameOver) return;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][col] === 0) {
        board[r][col] = current;
        renderCell(r, col);
        applyDropAnimation(r, col);
        if (checkWin(r, col, current)) {
          gameOver = true;
          updateStatus(`Player ${current} wins!`);
          return;
        }
        if (isDraw()) {
          gameOver = true;
          updateStatus('Draw!');
          return;
        }
        current = (current % playerCount) + 1; // rotate through N players
        updateStatus();
        return;
      }
    }
    updateStatus(`Column full. Player ${current}'s turn`);
  }

  function updateStatus(text = `Player ${current}'s turn`) {
    statusEl.textContent = text;
    statusEl.classList.remove('player-1','player-2','player-3','player-4');
    const cls = `player-${Math.min(current, playerClasses.length)}`;
    statusEl.classList.add(cls);
  }

  function getCssNumber(varName) {
    const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    const num = parseFloat(val.replace('px',''));
    return isNaN(num) ? 0 : num;
  }

  function applyDropAnimation(r, c) {
    const idx = r * COLS + c;
    const cellEl = boardEl.children[idx];
    const cellSize = getCssNumber('--cf-cell');
    const gapSize = getCssNumber('--cf-gap');
    const distance = r * (cellSize + gapSize);
    cellEl.style.setProperty('--drop-distance', `${distance}px`);
    cellEl.classList.add('drop');
    cellEl.addEventListener('animationend', () => {
      cellEl.classList.remove('drop');
    }, { once: true });
  }

  function highlightColumn(col) {
    if (highlightedCol === col) return;
    clearHighlightedColumn();
    highlightedCol = col;
    for (let r = 0; r < ROWS; r++) {
      const idx = r * COLS + col;
      boardEl.children[idx].classList.add('hint');
    }
  }

  function clearHighlightedColumn() {
    if (highlightedCol === null) return;
    for (let r = 0; r < ROWS; r++) {
      const idx = r * COLS + highlightedCol;
      boardEl.children[idx].classList.remove('hint');
    }
    highlightedCol = null;
  }

  boardEl.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    const cell = target.closest('.cell');
    if (!cell) return;
    const col = Number(cell.dataset.col);
    dropDisc(col);
  });

  boardEl.addEventListener('mousemove', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    const cell = target.closest('.cell');
    if (!cell) return;
    highlightColumn(Number(cell.dataset.col));
  });

  boardEl.addEventListener('mouseleave', () => {
    clearHighlightedColumn();
  });

  resetBtn.addEventListener('click', () => {
    resetGame();
  });

  playerCountEl?.addEventListener('change', () => {
    playerCount = parseInt(playerCountEl.value, 10);
    resetGame();
  });

  function resetGame() {
    board = createEmptyBoard();
    current = 1;
    gameOver = false;
    updateStatus();
    renderBoard();
    clearHighlightedColumn();
  }
  // Init
  createBoardDom();
  renderBoard();
  updateStatus();
});