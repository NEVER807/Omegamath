
const pool = document.querySelector('#pool');
const board = document.querySelector('#board');
const message = document.querySelector('#message');
const poolCount = document.querySelector('#pool-count');

let selected = null;

// 64 фрагмента первого документа OMEGA-004.
// Пока это исходные текстовые части, не готовый порядок решения.
const fragments = [
  "X₁ + X₂", "≡ 17 (mod", "X₃ · X₄", "Σ(k=1…8)",
  "A₁₁ = 0", "gcd(a,b)", "P(X) =", "∅ ≠ S",
  "X₅ − X₆", "29)", "A₁₂ = 1", "det(A)",
  "∏(i=1…n)", "X₇ + X₈", "≠ 0", "f(f(x))",
  "A₂₁ = 0", "A₂₂ = 1", "λ ∈ ℤ", "n!",
  "X₂ + X₄", "≡ 5 (mod", "A₂₃ = 0", "A₂₄ = 1",
  "lim(n→∞)", "∑Xᵢ", "R = ℤ/mℤ", "P ⊂ Q",
  "A₃₁ = 1", "A₃₂ = 0", "A₃₃ = 0", "A₃₄ = 0",
  "X₁ · X₇", "≠ X₇ · X₁", "φ(n)", "a ≡ b",
  "A₄₁ = 1", "A₄₂ = 1", "A₄₃ = 0", "A₄₄ = 1",
  "если и только если", "∀x ∈ S", "∃! x", "¬(P ∧ Q)",
  "A₅₁ = 0", "A₅₂ = 1", "A₅₃ = 0", "A₅₄ = 1",
  "x ∈ {1…8}", "xᵢ ≠ xⱼ", "i ≠ j", "σ ∈ S₈",
  "A₆₁ = 0", "A₆₂ = 1", "A₆₃ = 1", "A₆₄ = 0",
  "A₇₁ = 1", "A₇₂ = 0", "A₇₃ = 1", "A₇₄ = 1",
  "A₈₁ = 1", "A₈₂ = 0", "A₈₃ = 0", "A₈₄ = 1"
];

function makeTile(text, id) {
  const tile = document.createElement('div');
  tile.className = 'tile';
  tile.textContent = text;
  tile.dataset.id = String(id);
  tile.draggable = true;

  tile.addEventListener('click', e => {
    e.stopPropagation();
    selected = tile.dataset.id;

    document.querySelectorAll('.tile').forEach(t =>
      t.classList.remove('selected')
    );

    tile.classList.add('selected');
    message.textContent = 'Фрагмент выбран. Выберите ячейку.';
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

    slot.addEventListener('click', () => {
      if (selected) put(selected, slot);
    });

    slot.addEventListener('dragover', e => e.preventDefault());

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

  fragments.forEach((fragment, index) => {
    pool.appendChild(makeTile(fragment, index + 1));
  });

  createBoard();
  updateCount();
  message.textContent = 'Выберите фрагмент, затем ячейку.';
}

document.querySelector('#reset').addEventListener('click', reset);

document.querySelector('#check').addEventListener('click', () => {
  message.textContent = 'STRUCTURE CHECK: NOT CONNECTED.';
});

reset();
