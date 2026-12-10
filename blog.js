/* Blog tab: builds a reading list from BLOG_LIST. Styles: css/blog.css */
App.registerTab({
  id: 'blog',
  label: 'Blogs',
  render(page) {
    page.innerHTML = App.header('Blogs', BLOG_LIST.length) + '<div class="blog-list"></div>';
    const list = page.querySelector('.blog-list');

    BLOG_LIST.forEach(b => {
      const meta = `${b.date} · ${b.readTime} read`;
      const post = document.createElement('article');
      post.className = 'blog-post' + (b.cover ? '' : ' no-cover');
      post.tabIndex = 0;
      post.innerHTML = `
        <div>
          <p class="blog-meta">${meta}</p>
          <h3 class="blog-title">${b.title}</h3>
          <p class="blog-desc">${b.desc}</p>
          <div class="chips">${b.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
        </div>
        ${b.cover ? `<div class="blog-cover"><img src="${b.cover}" alt=""></div>` : ''}`;
      const open = () => b.url
        ? window.open(b.url, '_blank')
        : App.openModal({ title: b.title, subtitle: meta, tag: b.tags[0], color: 'var(--blog-accent)',
                          desc: b.desc, chips: b.tags, images: b.cover ? [b.cover] : [] });
      post.addEventListener('click', open);
      post.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
      list.appendChild(post);
    });
  }
});
