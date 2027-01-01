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
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(address);
      clearTimeout(timer);
      button.classList.add('copied');
      status.textContent = 'Email copied';
      timer = setTimeout(() => {
        button.classList.remove('copied');
        status.textContent = '';
      }, 2000);
    } catch {
      window.prompt('Copy this email address', address);
    }
  });
})();
