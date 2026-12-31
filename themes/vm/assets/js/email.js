// Drops the hidden decoy and turns "name (at) domain" into a mailto link.
document.querySelectorAll('[data-email]').forEach((el) => {
  el.querySelector('[hidden]')?.remove();
  const address = el.textContent.trim().replace(' (at) ', '@');
  const link = document.createElement('a');
  link.href = `mailto:${address}`;
  link.textContent = address;
  el.replaceWith(link);
});
