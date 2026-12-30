// Turns "name (at) domain" into a mailto link.
document.querySelectorAll('[data-email]').forEach((el) => {
  const address = el.textContent.trim().replace(' (at) ', '@');
  const link = document.createElement('a');
  link.href = `mailto:${address}`;
  link.textContent = address;
  el.replaceWith(link);
});
