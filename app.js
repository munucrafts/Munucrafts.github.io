/* Core: tab registry, hash router, shared helpers (page header + modal).
   To add a tab: create js/tabs/yourtab.js that calls App.registerTab({...})
   and add a <script> tag for it in index.html. Nothing else to change. */
const App = (() => {
  const tabs = [];
  const EMAIL = ['sarthakmishra520', 'gmail.com'].join('@');

  function registerTab(tab) { tabs.push(tab); } // { id, label, render(pageEl) }

  function show(id) {
    const tab = tabs.find(t => t.id === id) || tabs[0];
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.id === tab.id));
    const page = document.getElementById('page');
    page.innerHTML = '';
    tab.render(page);
    window.scrollTo({ top: 0 });
  }

  function start(defaultId) {
    const nav = document.getElementById('tab-nav');
    nav.innerHTML = tabs.map(t => `<button class="tab" data-id="${t.id}">${t.label}</button>`).join('');
    nav.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) location.hash = b.dataset.id; });
    window.addEventListener('hashchange', () => show(location.hash.slice(1)));
    document.getElementById('header-email').href = 'mailto:' + EMAIL;
    show(location.hash.slice(1) || defaultId);
  }

  function header(title, count) {
    return `<div class="page-head"><h2>${title}</h2>${count != null ? `<span class="count">${count} entries</span>` : ''}</div>`;
  }

  /* Modal with image carousel. data: { images, title, subtitle, tag, color, desc, features, chips, link, linkLabel } */
  let idx = 0, total = 0;
  function openModal(d) {
    const imgs = d.images && d.images.length ? d.images : [null];
    total = imgs.length; idx = 0;
    document.getElementById('modal').innerHTML = `
      <div class="carousel">
        <div class="track" id="track">${imgs.map(s => `<div class="slide">${s ? `<img src="${s}" alt="">` : `<i class="fa-solid fa-image fa-2x"></i>`}</div>`).join('')}</div>
        <button class="car-btn prev" id="prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>
        <button class="car-btn next" id="next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
        <span class="counter" id="counter"></span>
        <button class="close" id="close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <span class="tag" style="--c:${d.color || 'var(--accent)'}">${d.tag}</span>
        <h3>${d.title}</h3>
        <p class="modal-sub">${d.subtitle || ''}</p>
        <p>${d.desc}</p>
        ${d.features ? `<p class="label">Key features</p><div class="feats">${d.features.map(f => `<div class="feat"><i class="${f.icon}"></i>${f.text}</div>`).join('')}</div>` : ''}
        ${d.chips ? `<p class="label">Technology</p><div class="chips">${d.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>` : ''}
        <div class="actions">
          ${d.link ? `<a class="btn primary" href="${d.link}" target="_blank"><i class="fa-brands fa-github"></i> ${d.linkLabel || 'View code'}</a>` : ''}
          <button class="btn" id="close2">Close</button>
        </div>
      </div>`;
    document.getElementById('prev').onclick = () => step(-1);
    document.getElementById('next').onclick = () => step(1);
    document.getElementById('close').onclick = document.getElementById('close2').onclick = closeModal;
    step(0);
    document.getElementById('overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function step(dir) {
    idx = Math.max(0, Math.min(idx + dir, total - 1));
    document.getElementById('track').style.transform = `translateX(-${idx * 100}%)`;
    document.getElementById('prev').hidden = idx === 0;
    document.getElementById('next').hidden = idx === total - 1;
    document.getElementById('counter').textContent = total > 1 ? `${idx + 1} / ${total}` : '';
  }
  function closeModal() {
    document.getElementById('overlay').classList.remove('open');
    document.body.style.overflow = '';
  }
  document.addEventListener('click', e => { if (e.target.id === 'overlay') closeModal(); });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('overlay').classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  return { registerTab, start, header, openModal, EMAIL };
})();
