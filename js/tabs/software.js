/* Software tab: builds project cards from SOFTWARE_LIST. Styles: css/software.css */
App.registerTab({
  id: 'software',
  label: 'Software',
  render(page) {
    page.innerHTML = App.header('Software', SOFTWARE_LIST.length) + '<div class="software-grid"></div>';
    const grid = page.querySelector('.software-grid');

    SOFTWARE_LIST.forEach(p => {
      const color = CATEGORY_COLORS[p.category];
      const desc = p.desc.length > 140 ? p.desc.slice(0, 140) + '…' : p.desc;
      const card = document.createElement('article');
      card.className = 'software-card';
      card.tabIndex = 0;
      card.innerHTML = `
        <div class="software-thumb">${p.thumb ? `<img src="${p.thumb}" alt="">` : `<i class="${p.icon}"></i>`}</div>
        <div class="software-body">
          <span class="tag" style="--c:${color}">${p.tag}</span>
          <h3 class="software-title">${p.title}</h3>
          <p class="software-desc">${desc}</p>
        </div>
        <div class="chips">${p.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>`;
      const open = () => App.openModal({ ...p, color });
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
      grid.appendChild(card);
    });
  }
});
