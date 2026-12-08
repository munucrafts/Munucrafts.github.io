document.getElementById('proj-count').textContent = `0${PROJECTS.length} Entries`;
function tagHTML(tagClass, tag) {
  return `<span class="card-tag ${tagClass}">${tag}</span>`;
}

const grid = document.getElementById('grid');
PROJECTS.forEach(p => {
  const card = document.createElement('div');
  card.className = `card ${p.tagClass}`;

  const thumbInner = p.thumbnailImage
    ? `<img src="${p.thumbnailImage}" />`
    : (p.images && p.images.length)
      ? `<img src="${p.images[1]}" />`
      : `<div class="card-thumb-placeholder"><i class="${p.icon}"></i></div>`;

  card.innerHTML = `
    <div class="tick tl"></div>
    <div class="tick br"></div>
    <div class="card-thumb">${thumbInner}</div>
    <div class="card-body">
      <h3 class="card-title">${p.title}</h3>
      ${tagHTML(p.tagClass, p.tag)}
      <p class="card-desc">${p.desc.slice(0,140)}…</p>
    </div>
    <div class="card-footer">
      ${p.chips.map(ch => `<span class="chip">${ch}</span>`).join('')}
    </div>
  `;

  card.addEventListener('click', () => openModal(p));
  grid.appendChild(card);
});

let _carouselIndex = 0, _carouselTotal = 0;

function carouselGoTo(idx) {
  _carouselIndex = Math.max(0, Math.min(idx, _carouselTotal - 1));
  document.getElementById('m-track').style.transform = `translateX(-${_carouselIndex * 100}%)`;
  document.getElementById('m-prev').classList.toggle('hidden', _carouselIndex === 0);
  document.getElementById('m-next').classList.toggle('hidden', _carouselIndex === _carouselTotal - 1);
  document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === _carouselIndex));
  if (_carouselTotal > 1) document.getElementById('m-counter').textContent = `${_carouselIndex + 1} / ${_carouselTotal}`;
}
function carouselStep(dir) { carouselGoTo(_carouselIndex + dir); }

function openModal(p) {
  const images = (p.images && p.images.length) ? p.images : [];
  _carouselTotal = images.length || 1;
  _carouselIndex = 0;

  const track = document.getElementById('m-track');
  track.style.transition = 'none';
  track.style.transform = 'translateX(0)';
  track.innerHTML = images.length
    ? images.map(src => `<div class="carousel-slide"><img src="${src}" alt="" /></div>`).join('')
    : `<div class="carousel-slide icon-slide"><i class="${p.icon}"></i></div>`;
  track.getBoundingClientRect();
  track.style.transition = '';

  const dotsEl = document.getElementById('m-dots');
  dotsEl.innerHTML = _carouselTotal > 1
    ? images.map((_, i) => `<div class="carousel-dot${i===0?' active':''}" onclick="carouselGoTo(${i})"></div>`).join('')
    : '';

  document.getElementById('m-counter').textContent = _carouselTotal > 1 ? `1 / ${_carouselTotal}` : '';
  document.getElementById('m-prev').classList.add('hidden');
  document.getElementById('m-next').classList.toggle('hidden', _carouselTotal <= 1);

  document.getElementById('m-tag-wrap').innerHTML = tagHTML(p.tagClass, p.tag);
  document.getElementById('m-title').textContent = p.title;
  document.getElementById('m-sub').textContent = p.subtitle;
  document.getElementById('m-desc').textContent = p.desc;
  document.getElementById('m-feats').innerHTML = p.features.map(f =>
    `<div class="feat-item"><i class="${f.icon}"></i><span>${f.text}</span></div>`).join('');
  document.getElementById('m-chips').innerHTML = p.chips.map(ch => `<span class="chip">${ch}</span>`).join('');
  document.getElementById('m-link').href = p.link;

  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}
function handleOverlayClick(e) { if (e.target === document.getElementById('overlay')) closeModal(); }

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') carouselStep(-1);
  if (e.key === 'ArrowRight') carouselStep(1);
});

(function () {
  const carousel = document.getElementById('m-carousel');
  let startX = null;
  carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) carouselStep(dx < 0 ? 1 : -1);
    startX = null;
  }, { passive: true });
})();
