const RESUME_ID = '1nTlIL2HIKtqSjpGZBsgVzfwGdotriTg5'; // Google Drive file id

App.registerTab({
  id: 'resume',
  label: 'Resume',
  render(page) {
    page.innerHTML = App.header('Resume') + `
      <div class="panel">
        <iframe class="resume-frame" src="https://drive.google.com/file/d/${RESUME_ID}/preview" title="Resume" loading="lazy"></iframe>
        <div class="actions">
          <a class="btn primary" href="https://drive.google.com/file/d/${RESUME_ID}/view" target="_blank"><i class="fa-solid fa-up-right-from-square"></i> Open in Google Drive</a>
        </div>
      </div>`;
  }
});
