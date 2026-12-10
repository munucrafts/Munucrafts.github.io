/* Core: tab registry, tab switching, entry count, shared modal, email.
   To add a tab: create js/tabs/yourtab.js that calls App.registerTab({...})
   and add a <script> tag for it in index.html. */
const App = (() => {
  const tabs = [];

  /* obfuscated email (avoids plaintext mailto: in page source) */
  const EMAIL = ['s','a','r','t','h','a','k','m','i','s','h','r','a','5','2','0'].join('') + '@' + ['g','m','a','i','l','.','c','o','m'].join('');

  // { id, label, render(pageEl), enabled? }  Tabs with enabled: false are left out completely.
  function registerTab(tab) { if (tab.enabled !== false) tabs.push(tab); }

  /* Shows "0N Entries" in the box next to the tabs; pass null to hide it */
  function setCount(n) {
    const el = document.getElementById('proj-count');
    el.style.display = n == null ? 'none' : '';
    if (n != null) el.textContent = `0${n} Entries`;
  }

  function tagHTML(color, tag) {
    return `<span class="card-tag" style="--swatch:${color}">${tag}</span>`;
  }

  function show(id) {
    const tab = tabs.find(t => t.id === id) || tabs[0];
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab.id));
    const page = document.getElementById('page');
    page.innerHTML = '';
    setCount(null);
    tab.render(page);
  }

  function start(defaultId) {
    const nav = document.getElementById('tab-nav');
    nav.innerHTML = tabs.map(t => `<button class="tab-btn" data-tab="${t.id}">${t.label}</button>`).join('');
    nav.addEventListener('click', e => { const b = e.target.closest('.tab-btn'); if (b) show(b.dataset.tab); });
    document.getElementById('sidebar-email-link').href = 'mailto:' + EMAIL;
    setupThemeToggle();
    show(defaultId);
  }

  /* ── light / dark toggle (choice is remembered in this browser) ── */
  function setupThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const root = document.documentElement;

    const SUN_SVG = `
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
      </svg>`;
    const MOON_ICON = '<i class="fa-solid fa-moon"></i>';

    const paint = () => {
      const dark = root.dataset.theme === 'dark';
      btn.innerHTML = dark ? SUN_SVG : MOON_ICON;
      btn.title = dark ? 'Light theme' : 'Dark theme';
    };
    btn.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      paint();
    });
    paint();
  }

  /* ── modal ──
     data: { images, icon, title, subtitle, tag, color, desc, features, chips, link, linkIcon, linkLabel } */
  let idx = 0, total = 0;
  const $ = id => document.getElementById(id);

  function goTo(i) {
    idx = Math.max(0, Math.min(i, total - 1));
    $('m-track').style.transform = `translateX(-${idx * 100}%)`;
    $('m-prev').classList.toggle('hidden', idx === 0);
    $('m-next').classList.toggle('hidden', idx === total - 1);
    document.querySelectorAll('.carousel-dot').forEach((d, n) => d.classList.toggle('active', n === idx));
    $('m-counter').textContent = total > 1 ? `${idx + 1} / ${total}` : '';
  }

  function openModal(d) {
    const images = d.images && d.images.length ? d.images : [];
    total = images.length || 1;
    const track = $('m-track');
    track.style.transition = 'none';
    track.innerHTML = images.length
      ? images.map(src => `<div class="carousel-slide"><img src="${src}" alt="" /></div>`).join('')
      : `<div class="carousel-slide icon-slide"><i class="${d.icon || 'fa-solid fa-image'}"></i></div>`;
    track.getBoundingClientRect();
    track.style.transition = '';
    $('m-dots').innerHTML = total > 1 ? images.map((_, i) => `<div class="carousel-dot" data-i="${i}"></div>`).join('') : '';

    $('m-tag-wrap').innerHTML = tagHTML(d.color, d.tag);
    $('m-title').textContent = d.title;
    $('m-sub').textContent = d.subtitle || '';
    $('m-desc').textContent = d.desc;
    $('m-feats-wrap').style.display = d.features ? '' : 'none';
    $('m-feats').innerHTML = (d.features || []).map(f => `<div class="feat-item"><i class="${f.icon}"></i><span>${f.text}</span></div>`).join('');
    $('m-chips').innerHTML = (d.chips || []).map(ch => `<span class="chip">${ch}</span>`).join('');
    const link = $('m-link');
    link.style.display = d.link ? '' : 'none';
    link.href = d.link || '#';
    link.innerHTML = `<i class="${d.linkIcon || 'fa-brands fa-github'}"></i> ${d.linkLabel || 'View Code'}`;

    goTo(0);
    $('overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    $('overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    $('m-prev').onclick = () => goTo(idx - 1);
    $('m-next').onclick = () => goTo(idx + 1);
    $('m-close').onclick = $('m-close2').onclick = closeModal;
    $('m-dots').onclick = e => { if (e.target.dataset.i) goTo(+e.target.dataset.i); };
    $('overlay').onclick = e => { if (e.target.id === 'overlay') closeModal(); };
    let startX = null;
    $('m-carousel').addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    $('m-carousel').addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) goTo(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  });
  document.addEventListener('keydown', e => {
    if (!$('overlay').classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') goTo(idx - 1);
    if (e.key === 'ArrowRight') goTo(idx + 1);
  });

  return { registerTab, start, setCount, tagHTML, openModal, EMAIL };
})();
