
const pool = document.querySelector('#pool');
const board = document.querySelector('#board');
const message = document.querySelector('#message');
const poolCount = document.querySelector('#pool-count');

let selected = null;

function makeTile(n) {
  const tile = document.createElement('div');
  tile.className = 'tile';
  tile.textContent = String(n).padStart(2, '0');
  tile.dataset.id = String(n);
  tile.draggable = true;

  tile.addEventListener('click', e => {
    e.stopPropagation();
    selected = tile.dataset.id;

    document.querySelectorAll('.tile').forEach(t =>
      t.classList.remove('selected')
    );

    tile.classList.add('selected');

    message.textContent =
      `Фрагмент ${tile.textContent} выбран. Нажмите на ячейку.`;
  });

  tile.addEventListener('dragstart', e => {
    selected = tile.dataset.id;
    e.dataTransfer.setData('text/plain', selected);
  });

  return tile;
}

function updateCount() {
  poolCount.textContent = `${pool.children.length} / 64`;
}

function createBoard() {
  for (let i = 0; i < 64; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.slot = String(i);
    slot.textContent = String(i + 1).padStart(2, '0');

    slot.addEventListener('click', () => {
      if (selected) {
        put(selected, slot);
      }
    });

    slot.addEventListener('dragover', e => {
      e.preventDefault();
    });

    slot.addEventListener('drop', e => {
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      if (id) put(id, slot);
    });

    board.appendChild(slot);
  }
}

function findTile(id) {
  return [...document.querySelectorAll('.tile')]
    .find(tile => tile.dataset.id === id);
}

function put(id, target) {
  const tile = findTile(id);
  if (!tile) return;

  const source = tile.parentElement;
  if (source === target) return;

  const existing = target.querySelector('.tile');

  if (existing) {
    if (source.classList.contains('slot')) {
      source.appendChild(existing);
    } else {
      pool.appendChild(existing);
    }
  }

  target.textContent = '';
  target.appendChild(tile);

  selected = null;

  document.querySelectorAll('.tile').forEach(t =>
    t.classList.remove('selected')
  );

  updateCount();
  message.textContent = 'Фрагмент перемещён.';
}

function reset() {
  pool.innerHTML = '';
  board.innerHTML = '';
  selected = null;

  for (let n = 1; n <= 64; n++) {
    pool.appendChild(makeTile(n));
  }

  createBoard();
  updateCount();

  message.textContent =
    'Выберите фрагмент, затем нажмите на ячейку.';
}

document.querySelector('#reset').addEventListener('click', reset);

document.querySelector('#check').addEventListener('click', () => {
  message.textContent =
    'Проверка структуры пока не подключена.';
});

reset();
