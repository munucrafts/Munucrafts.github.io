/* ── obfuscated email (avoids plaintext mailto: in page source) ── */
let OBFUSCATED_EMAIL = '';
(function () {
  const user = ['s', 'a', 'r', 't', 'h', 'a', 'k', 'm', 'i', 's', 'h', 'r', 'a', '5', '2', '0'].join('');
  const domain = ['g', 'm', 'a', 'i', 'l', '.', 'c', 'o', 'm'].join('');
  OBFUSCATED_EMAIL = user + '@' + domain;
  const mailtoLink = 'mailto:' + OBFUSCATED_EMAIL;

  const sidebarLink = document.getElementById('sidebar-email-link');
  if (sidebarLink) sidebarLink.href = mailtoLink;
})();
