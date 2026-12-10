/* Software tab: project cards from SOFTWARE_LIST. Styles: css/software.css */
App.registerTab({
  id: 'software',
  label: 'Software',
  enabled: false,
  render(page) {
    App.setCount(SOFTWARE_LIST.length);
    page.innerHTML = '<div class="grid"></div>';
    const grid = page.querySelector('.grid');
    SOFTWARE_LIST.forEach(p => {
      const color = CATEGORY_COLORS[p.category];
      const card = document.createElement('div');
      card.className = 'card';
      card.style.setProperty('--swatch', color);
      card.innerHTML = `
        <div class="tick tl"></div>
        <div class="tick br"></div>
        <div class="card-thumb">${p.thumb ? `<img src="${p.thumb}" />` : `<div class="card-thumb-placeholder"><i class="${p.icon}"></i></div>`}</div>
        <div class="card-body">
          <h3 class="card-title">${p.title}</h3>
          ${App.tagHTML(color, p.tag)}
          <p class="card-desc">${p.desc.slice(0, 140)}…</p>
        </div>
        <div class="card-footer">${p.chips.map(ch => `<span class="chip">${ch}</span>`).join('')}</div>`;
      card.addEventListener('click', () => App.openModal({ ...p, color }));
      grid.appendChild(card);
    });
  }
});
