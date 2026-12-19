// ========== DATA ==========
const pets = [
  { id: 1, name: 'Mochi', breed: 'corgi', tags: ['Corgi', 'Juguet\u00f3n'], filter: 'corgis' },
  { id: 2, name: 'Canela', breed: 'dachshund', tags: ['Salchicha', 'Curiosa'], filter: 'salchichas' },
  { id: 3, name: 'Trufa', breed: 'dachshund', tags: ['Salchicha', 'Oscura'], filter: 'salchichas', variant: 'dark' },
  { id: 4, name: 'Miso', breed: 'cat', tags: ['Gato', 'Elegante'], filter: 'gatos' },
  { id: 5, name: 'Nube', breed: 'pomeranian', tags: ['Pomeranian', 'Esponjoso'], filter: 'pelo-largo' },
];

const petsLayer = document.getElementById('petsLayer');
const parkWidth = () => petsLayer.offsetWidth || window.innerWidth;

function createParkPet(pet) {
  const el = document.createElement('div');
  el.className = `pet ${pet.breed} ${pet.variant || ''} walking`;
  el.dataset.id = pet.id;
  el.innerHTML = `<span class="pet-name">${pet.name}</span><div class="sprite"></div>`;

  let x = 40 + Math.random() * (parkWidth() - 160);
  let dir = Math.random() > 0.5 ? 1 : -1;
  let speed = 0.4 + Math.random() * 0.5;

  el.style.left = x + 'px';
  if (dir < 0) el.classList.add('facing-left');

  setTimeout(() => {
    el.classList.add('show-name');
    setTimeout(() => el.classList.remove('show-name'), 2500);
  }, 500 + Math.random() * 1500);

  el.addEventListener('click', () => el.classList.toggle('show-name'));
  petsLayer.appendChild(el);

  function walk() {
    x += dir * speed;
    const maxX = parkWidth() - 100;
    if (x > maxX) { dir = -1; el.classList.add('facing-left'); }
    else if (x < 20) { dir = 1; el.classList.remove('facing-left'); }
    if (Math.random() < 0.004) {
      el.classList.remove('walking');
      setTimeout(() => el.classList.add('walking'), 800 + Math.random() * 1200);
    }
    el.style.left = x + 'px';
    requestAnimationFrame(walk);
  }
  requestAnimationFrame(walk);
}

pets.forEach(createParkPet);

const petsGrid = document.getElementById('petsGrid');
const noResults = document.getElementById('noResults');

function breedLabel(b) {
  const map = { corgi: 'Corgi', dachshund: 'Salchicha', pomeranian: 'Pomeranian', cat: 'Gato' };
  return map[b] || b;
}

function renderCards(filter = 'todas') {
  const filtered = filter === 'todas' ? pets : pets.filter(p => p.filter === filter);
  petsGrid.innerHTML = '';
  noResults.style.display = filtered.length ? 'none' : 'block';
  filtered.forEach(pet => {
    const card = document.createElement('div');
    card.className = 'pet-card';
    card.innerHTML = `
      <div class="card-sprite">
        <div class="pet ${pet.breed} ${pet.variant || ''}"><div class="sprite"></div></div>
      </div>
      <h3>${pet.name}</h3>
      <div class="breed">${breedLabel(pet.breed)}</div>
      <div class="tags">${pet.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    petsGrid.appendChild(card);
  });
}

renderCards();

document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCards(btn.dataset.filter);
});

const modal = document.getElementById('modal');
const openModal = () => modal.classList.add('open');
const closeModal = () => modal.classList.remove('open');

document.getElementById('btnAddHeader').addEventListener('click', openModal);
document.getElementById('btnAddHero').addEventListener('click', openModal);
document.getElementById('btnCancel').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

document.getElementById('addForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('petName').value.trim();
  const breed = document.getElementById('petBreed').value;
  if (!name) return;
  const filterMap = { corgi: 'corgis', dachshund: 'salchichas', pomeranian: 'pelo-largo', cat: 'gatos' };
  const newPet = { id: Date.now(), name, breed, tags: [breedLabel(breed), 'Nuevo'], filter: filterMap[breed] };
  pets.push(newPet);
  createParkPet(newPet);
  renderCards(document.querySelector('.filter-btn.active').dataset.filter);
  closeModal();
  e.target.reset();
  document.getElementById('parque').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('nav a, a[href="#registro"]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    document.querySelectorAll('nav a').forEach(n => n.classList.remove('active'));
    if (a.closest('nav')) a.classList.add('active');
  });
});
