// Mobile navigation
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Animal tabs
const animalTabs = document.querySelectorAll('.animal-tab');
const animalPanels = document.querySelectorAll('.animal-panel');

animalTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const animal = tab.dataset.animal;
    animalTabs.forEach((t) => t.classList.remove('active'));
    animalPanels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`panel-${animal}`)?.classList.add('active');
  });
});

// Interactive map data
const mapData = {
  serengeti: {
    outline: 'M 40 80 L 360 60 L 380 200 L 320 240 L 60 220 Z',
    spots: [
      { x: 180, y: 140, label: 'Seronera', animals: 'Simba, Twiga', color: '#d4a853' },
      { x: 280, y: 100, label: 'Grumeti', animals: 'Nyati, Simba', color: '#6b8e6b' },
      { x: 120, y: 180, label: 'Ndutu', animals: 'Swala (uhamiaji)', color: '#4a7c9e' },
      { x: 220, y: 200, label: 'Plaini Kusini', animals: 'Swala, Nyumbu', color: '#c4a35a' },
    ],
  },
  manyara: {
    outline: 'M 120 40 L 280 50 L 300 220 L 100 230 Z',
    spots: [
      { x: 200, y: 180, label: 'Ziwa Manyara', animals: 'Flamingo, Nyati', color: '#4a7c9e' },
      { x: 160, y: 120, label: 'Msitu Mninga', animals: 'Twiga, Simba', color: '#2d5a3d' },
      { x: 240, y: 100, label: 'Bonde la Ufa', animals: 'Twiga, Tembo', color: '#d4a853' },
    ],
  },
  mikumi: {
    outline: 'M 50 100 L 350 90 L 360 210 L 40 200 Z',
    spots: [
      { x: 200, y: 150, label: 'Uwanja Mkata', animals: 'Nyati, Simba, Swala', color: '#d4a853' },
      { x: 280, y: 130, label: 'Ziwa Mkata', animals: 'Nyati, Ndege', color: '#4a7c9e' },
      { x: 120, y: 140, label: 'Barabara Kuu', animals: 'Twiga, Tembo', color: '#6b8e6b' },
    ],
  },
};

const mapSpots = document.getElementById('map-spots');
const mapLegend = document.getElementById('map-legend');
const mapBtns = document.querySelectorAll('.map-btn');
let currentMap = 'serengeti';

function renderMap(park) {
  const data = mapData[park];
  if (!data || !mapSpots) return;

  mapSpots.innerHTML = `
    <path d="${data.outline}" fill="rgba(45,90,61,0.4)" stroke="rgba(212,168,83,0.5)" stroke-width="2"/>
    ${data.spots
      .map(
        (s, i) => `
      <g class="map-spot" data-index="${i}">
        <circle cx="${s.x}" cy="${s.y}" r="10" fill="${s.color}" stroke="#fff" stroke-width="2"/>
        <text x="${s.x}" y="${s.y - 16}" text-anchor="middle">${s.label}</text>
      </g>
    `
      )
      .join('')}
  `;

  if (mapLegend) {
    mapLegend.innerHTML = data.spots
      .map(
        (s) => `
      <div class="legend-item">
        <span class="legend-dot" style="background:${s.color}"></span>
        <span><strong>${s.label}</strong> — ${s.animals}</span>
      </div>
    `
      )
      .join('');
  }
}

mapBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentMap = btn.dataset.map;
    mapBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderMap(currentMap);
  });
});

renderMap('serengeti');

// Smooth highlight on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.park-card, .location-card, .timeline-step').forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
