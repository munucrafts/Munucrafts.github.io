/* Runs on every page: decodes the email (kept out of the page source as plain text)
   and wires up the header's Email button. */
(function () {
  let email = '';
  try {
    email = atob(document.body.dataset.e || '');
  } catch (err) { /* ignore */ }

  window.SITE_EMAIL = email;

  const link = document.getElementById('sidebar-email-link');
  if (link && email) link.href = 'mailto:' + email;
})();
