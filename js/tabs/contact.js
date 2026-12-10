App.registerTab({
  id: 'contact',
  label: 'Contact',
  render(page) {
    page.innerHTML = App.header('Contact') + `
      <div class="panel">
        <p>Got a project, a question, or want to talk graphics, games or engines? Copy my email and drop it into whatever mail app you use.</p>
        <div class="email-row">
          <span>${App.EMAIL}</span>
          <button class="btn primary" id="copy-email"><i class="fa-solid fa-copy"></i> Copy email</button>
        </div>
      </div>`;
    const btn = page.querySelector('#copy-email');
    btn.onclick = async () => {
      const original = btn.innerHTML;
      try { await navigator.clipboard.writeText(App.EMAIL); btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied'; }
      catch { btn.textContent = 'Select it manually'; }
      setTimeout(() => btn.innerHTML = original, 2000);
    };
  }
});
