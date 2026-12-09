/* Cards pages (Software and any page that uses the cards layout).
   The cards themselves are built at site build time; this file only powers
   the popup that opens when you click one. */
(function () {
  const dataEl = document.getElementById('cards-data');
  if (!dataEl) return;
  const ITEMS = JSON.parse(dataEl.textContent);

  const $ = id => document.getElementById(id);
  const overlay = $('overlay');
  let index = 0, total = 0;

  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function goTo(i) {
    index = Math.max(0, Math.min(i, total - 1));
    $('m-track').style.transform = `translateX(-${index * 100}%)`;
    $('m-prev').classList.toggle('hidden', index === 0);
    $('m-next').classList.toggle('hidden', index === total - 1);
    document.querySelectorAll('.carousel-dot').forEach((d, n) => d.classList.toggle('active', n === index));
    if (total > 1) $('m-counter').textContent = `${index + 1} / ${total}`;
  }
  const step = dir => goTo(index + dir);

  function openModal(p) {
    const images = p.images && p.images.length ? p.images : [];
    total = images.length || 1;
    index = 0;

    const track = $('m-track');
    track.style.transition = 'none';
    track.style.transform = 'translateX(0)';
    track.innerHTML = images.length
      ? images.map(src => `<div class="carousel-slide"><img src="${esc(src)}" alt="" /></div>`).join('')
      : `<div class="carousel-slide icon-slide"><i class="${esc(p.icon || '')}"></i></div>`;
    track.getBoundingClientRect();
    track.style.transition = '';

    const dots = $('m-dots');
    dots.innerHTML = total > 1 ? images.map((_, n) => `<div class="carousel-dot${n === 0 ? ' active' : ''}"></div>`).join('') : '';
    dots.querySelectorAll('.carousel-dot').forEach((d, n) => d.addEventListener('click', () => goTo(n)));

    $('m-counter').textContent = total > 1 ? `1 / ${total}` : '';
    $('m-prev').classList.add('hidden');
    $('m-next').classList.toggle('hidden', total <= 1);

    $('m-tag-wrap').innerHTML = `<span class="card-tag" style="--swatch:${esc(p.color || '')}">${esc(p.tag || '')}</span>`;
    $('m-title').textContent = p.title;
    $('m-sub').textContent = p.subtitle || '';
    $('m-desc').textContent = p.desc || '';
    $('m-feats').innerHTML = (p.features || []).map(f =>
      `<div class="feat-item"><i class="${esc(f.icon)}"></i><span>${esc(f.text)}</span></div>`).join('');
    $('m-chips').innerHTML = (p.chips || []).map(c => `<span class="chip">${esc(c)}</span>`).join('');
    $('m-link').href = p.link || '#';

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('#grid .card').forEach(card => {
    const open = () => openModal(ITEMS[Number(card.dataset.index)]);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  $('m-prev').addEventListener('click', () => step(-1));
  $('m-next').addEventListener('click', () => step(1));
  $('m-close').addEventListener('click', closeModal);
  $('m-close-btn').addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  const carousel = $('m-carousel');
  let startX = null;
  carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    startX = null;
  }, { passive: true });
})();
