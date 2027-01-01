(() => {
  const button = document.querySelector('.email button');
  if (!button) return;
  const status = button.nextElementSibling;
  const label = button.textContent.trim();
  const address = label.replaceAll(' dot ', '.').replace(' at ', '@');
  button.title = 'Copy email address';
  button.setAttribute('aria-label', 'Copy email address: ' + label);
  button.disabled = false;
  let timer;

  button.addEventListener('click', async () => {
    clearTimeout(timer);
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Email copied';
      timer = setTimeout(() => { status.textContent = ''; }, 1800);
    } catch {
      window.prompt('Copy this email address', address);
    }
  });
})();
