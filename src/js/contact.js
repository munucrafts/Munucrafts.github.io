/* ── contact page: plain copyable email, no form, no third party ── */
const emailDisplay = document.getElementById('contact-email-display');
const copyEmailBtn = document.getElementById('copy-email-btn');
if (emailDisplay) emailDisplay.textContent = window.SITE_EMAIL;

async function copyText(text, btn) {
  const original = btn.innerHTML;
  try {
    await navigator.clipboard.writeText(text);
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
    } catch (err2) {
      btn.innerHTML = `<i class="fa-solid fa-xmark"></i> Select manually`;
    }
    document.body.removeChild(ta);
  }
  setTimeout(() => { btn.innerHTML = original; }, 2000);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => copyText(window.SITE_EMAIL, copyEmailBtn));
}
