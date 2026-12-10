/* Resume tab: download / open buttons + Google Drive preview. Styles: css/resume.css */
const RESUME_ID = '1nTlIL2HIKtqSjpGZBsgVzfwGdotriTg5'; // Google Drive file id

App.registerTab({
  id: 'resume',
  label: 'Resume',
  enabled: true,
  render(page) {
    page.innerHTML = `
      <div class="resume-panel">
        <div class="resume-actions">
          <a class="btn btn-primary" href="https://drive.google.com/uc?export=download&id=${RESUME_ID}"><i class="fa-solid fa-download"></i> Download Resume</a>
          <a class="btn" href="https://drive.google.com/file/d/${RESUME_ID}/view?usp=sharing" target="_blank"><i class="fa-solid fa-up-right-from-square"></i> Open in New Window</a>
        </div>
        <iframe class="resume-frame" src="https://drive.google.com/file/d/${RESUME_ID}/preview" title="Resume" loading="lazy"></iframe>
      </div>`;
  }
});
