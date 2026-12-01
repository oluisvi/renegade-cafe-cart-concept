// Content is intentionally limited to confirmed public information.
// The flavor card links to the business's current social updates rather than guessing a live menu.
document.querySelectorAll('a[href^="https://"]').forEach((link) => {
  link.addEventListener('click', () => link.setAttribute('aria-label', `${link.textContent.trim()} (opens in a new tab)`));
});
