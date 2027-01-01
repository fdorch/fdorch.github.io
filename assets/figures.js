// Keep the original link under the pointer so clicks still open the PDF.
(() => {
  const preview = document.createElement('img');
  preview.className = 'figure-preview';
  preview.alt = '';
  preview.hidden = true;
  document.body.append(preview);
  let active;

  function position() {
    if (!active) return;
    const rect = active.getBoundingClientRect();
    const margin = 14;
    const left = Math.min(rect.left, document.documentElement.clientWidth - preview.offsetWidth - margin);
    const top = Math.min(rect.top + (rect.height - preview.offsetHeight) / 2,
                         window.innerHeight - preview.offsetHeight - margin);
    preview.style.left = Math.max(margin, left) + 'px';
    preview.style.top = Math.max(margin, top) + 'px';
  }

  function show(figure) {
    const img = figure.querySelector('img') || figure;
    if (!img.naturalWidth) return;
    active = figure;
    preview.src = img.currentSrc;
    preview.hidden = false;
    position();
  }

  function hide() {
    active = null;
    preview.hidden = true;
  }

  preview.onload = position;
  for (const figure of document.querySelectorAll('.paper-figure')) {
    figure.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') show(figure);
    });
    figure.addEventListener('focus', () => {
      if (figure.matches(':focus-visible')) show(figure);
    });
    for (const event of ['pointerleave', 'blur', 'click']) {
      figure.addEventListener(event, () => { if (active === figure) hide(); });
    }
  }
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, {passive:true});
  window.addEventListener('resize', hide);
})();
