/* Blog tab: post cards from BLOG_LIST. Styles: css/blog.css */
App.registerTab({
  id: 'blog',
  label: 'Blogs',
  disabled: true,   // set to false (or delete this line) to turn the tab back on
  render(page) {
    App.setCount(BLOG_LIST.length);
    page.innerHTML = '<div class="blog-grid"></div>';
    const grid = page.querySelector('.blog-grid');
    BLOG_LIST.forEach(b => {
      const meta = `${b.date} · ${b.readTime} read`;
      const card = document.createElement('div');
      card.className = 'blog-card';
      card.innerHTML = `
        <div class="blog-cover">${b.cover ? `<img src="${b.cover}" alt="">` : `<i class="${b.icon}"></i>`}</div>
        <div class="blog-body">
          <p class="blog-meta">${meta}</p>
          <h3 class="blog-title">${b.title}</h3>
          <p class="blog-desc">${b.desc}</p>
        </div>
        <div class="blog-footer">${b.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>`;
      card.addEventListener('click', () => b.url
        ? window.open(b.url, '_blank')
        : App.openModal({ title: b.title, subtitle: meta, tag: 'Blog', color: 'var(--blog-accent)', icon: b.icon,
                          desc: b.desc, chips: b.tags, images: b.cover ? [b.cover] : [] }));
      grid.appendChild(card);
    });
  }
});
