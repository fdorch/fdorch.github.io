document.querySelectorAll('.citation-body').forEach(panel => {
  const button = panel.querySelector('button');
  const code = panel.querySelector('code');
  const status = panel.querySelector('[role="status"]');
  let timer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Selected. Use Ctrl+C or ⌘C to copy.';
    }
    timer = setTimeout(() => { status.textContent = ''; }, 3500);
  });
});
