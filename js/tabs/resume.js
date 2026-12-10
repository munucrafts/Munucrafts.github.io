/* Resume tab: Google Drive preview. Styles: css/resume.css */
const RESUME_ID = '1nTlIL2HIKtqSjpGZBsgVzfwGdotriTg5'; // Google Drive file id

App.registerTab({
  id: 'resume',
  label: 'Resume',
  render(page) {
    page.innerHTML = `
      <div class="resume-panel">
        <iframe class="resume-frame" src="https://drive.google.com/file/d/${RESUME_ID}/preview" title="Resume" loading="lazy"></iframe>
        <div><a class="btn btn-primary" href="https://drive.google.com/file/d/${RESUME_ID}/view?usp=sharing" target="_blank"><i class="fa-solid fa-up-right-from-square"></i> Open in Google Drive</a></div>
      </div>`;
  }
});
