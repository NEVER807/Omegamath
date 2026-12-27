const pool = document.querySelector('#pool');
const board = document.querySelector('#board');
const message = document.querySelector('#message');
const poolCount = document.querySelector('#pool-count');
let selected = null;
const placed = new Map();

function makeTile(n){
  const el=document.createElement('div');
  el.className='tile'; el.draggable=true; el.textContent=String(n).padStart(2,'0');
  el.dataset.id=String(n);
  el.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',String(n)); selected=String(n)});
  el.addEventListener('click',()=>{selected=String(n);document.querySelectorAll('.tile').forEach(t=>t.classList.remove('selected'));el.classList.add('selected');message.textContent=`Фрагмент ${String(n).padStart(2,'0')} выбран. Нажмите на ячейку поля.`});
  return el;
}
function updateCount(){poolCount.textContent=`${pool.children.length} / 64`;}
function returnToPool(id){
  const old=placed.get(id); if(!old)return;
  old.remove(); placed.delete(id);
  pool.appendChild(makeTile(Number(id))); updateCount();
}
function createBoard(){
  for(let i=0;i<64;i++){
    const slot=document.createElement('div');slot.className='slot';slot.textContent=String(i+1).padStart(2,'0');slot.dataset.slot=String(i);
    slot.addEventListener('dragover',e=>e.preventDefault());
    slot.addEventListener('drop',e=>{e.preventDefault();const id=e.dataTransfer.getData('text/plain');put(id,slot)});
    slot.addEventListener('click',()=>{if(selected){put(selected,slot);selected=null}else if(slot.firstChild){returnToPool(slot.firstChild.dataset.id)}});
    board.appendChild(slot);
  }
}
function put(id,slot){
  if(!id)return;
  if(slot.firstChild)returnToPool(slot.firstChild.dataset.id);
  const tile=[...pool.children].find(x=>x.dataset.id===id);
  if(!tile)return;
  const copy=makeTile(Number(id));copy.draggable=true;
  slot.textContent='';slot.appendChild(copy);placed.set(id,slot);tile.remove();updateCount();
  message.textContent='Фрагмент размещён. Пока это демонстрационные карточки, не настоящая загадка.';
}
function reset(){
  placed.clear();pool.innerHTML='';board.innerHTML='';selected=null;
  for(let n=1;n<=64;n++)pool.appendChild(makeTile(n));
  createBoard();updateCount();message.textContent='Поле сброшено.';
}
document.querySelector('#reset').addEventListener('click',reset);
document.querySelector('#check').addEventListener('click',()=>{message.textContent='Проверка пока отключена: правильная раскладка будет добавлена после подготовки и проверки 64 настоящих фрагментов.'});
reset();
