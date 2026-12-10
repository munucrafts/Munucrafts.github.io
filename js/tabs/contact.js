/* Contact tab: plain copyable email. Styles: css/contact.css */
App.registerTab({
  id: 'contact',
  label: 'Contact',
  enabled: true,
  render(page) {
    page.innerHTML = `
      <div class="contact-form">
        <p class="contact-intro">
          Got a project, a question, or just want to talk graphics, games, engines, or anything else? Reach out
          directly. Copy the address below and drop it into whatever you use, Gmail, Outlook, or your phone's mail app.
        </p>
        <div class="form-field">
          <label>Email</label>
          <div class="compose-actions">
            <span class="compose-row-value">${App.EMAIL}</span>
            <button type="button" class="btn btn-primary" id="copy-email-btn"><i class="fa-solid fa-copy"></i> Copy Email</button>
          </div>
        </div>
      </div>`;

    const btn = page.querySelector('#copy-email-btn');
    btn.addEventListener('click', async () => {
      const original = btn.innerHTML;
      try {
        await navigator.clipboard.writeText(App.EMAIL);
        btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = App.EMAIL; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`; }
        catch (err2) { btn.innerHTML = `<i class="fa-solid fa-xmark"></i> Select manually`; }
        document.body.removeChild(ta);
      }
      setTimeout(() => { btn.innerHTML = original; }, 2000);
    });
  }
});