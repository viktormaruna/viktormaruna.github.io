// Turns "name (at) domain" into a mailto link with a copy button.
document.querySelectorAll('[data-email]').forEach((el) => {
  const address = el.textContent.trim().replace(' (at) ', '@');
  const link = document.createElement('a');
  link.href = `mailto:${address}`;
  link.textContent = address;
  el.replaceWith(link);

  // The clipboard API needs HTTPS or localhost.
  if (!navigator.clipboard) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy email address');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Failed';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
  link.closest('li').append(button);
});
