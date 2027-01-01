(() => {
  const home = document.querySelector('.mark');
  if (!home) return;

  // Keep the favicon image underneath as the resting state and no-JS fallback.
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 32 32');
  svg.setAttribute('aria-hidden', 'true');
  const line = document.createElementNS(svg.namespaceURI, 'polyline');
  svg.append(line);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function samplePath() {
    // One-dimensional Brownian motion at 48 equal time steps.
    const values = [0];
    for (let i = 1; i <= 48; i++) {
      const radius = Math.sqrt(-2 * Math.log(1 - Math.random()));
      values.push(values[i - 1] + radius * Math.cos(2 * Math.PI * Math.random()));
    }
    const min = Math.min(...values);
    const range = Math.max(...values) - min || 1;
    return values.map((value, i) =>
      [2 + 28 * i / 48, 28 - 24 * (value - min) / range].join(',')
    ).join(' ');
  }

  // Wipe each new path over the previous one so the logo never flashes blank.
  const previous = line.cloneNode();
  svg.prepend(previous);
  let reveal, erase;
  let hovering = false;

  function stop() {
    if (reveal) {
      reveal.onfinish = null;
      reveal.cancel();
      erase.cancel();
      reveal = erase = null;
    }
    previous.removeAttribute('points');
    line.removeAttribute('points');
    svg.remove();
  }

  function draw() {
    previous.setAttribute('points', line.getAttribute('points') || '');
    line.setAttribute('points', samplePath());
    if (!svg.isConnected) home.append(svg);
    if (reduced.matches) return;

    const timing = {duration: 900, easing: 'linear'};
    erase = previous.animate([
      {clipPath: 'inset(0)'}, {clipPath: 'inset(0 0 0 100%)', offset: 0.8},
      {clipPath: 'inset(0 0 0 100%)'}
    ], timing);
    reveal = line.animate([
      {clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0)', offset: 0.8},
      {clipPath: 'inset(0)'}
    ], timing);
    reveal.onfinish = () => {
      previous.removeAttribute('points');
      if (hovering && !reduced.matches) draw();
    };
  }

  home.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovering = true;
    stop();
    draw();
  });
  function leave() {
    hovering = false;
    stop();
  }
  home.addEventListener('pointerleave', leave);
  home.addEventListener('pointercancel', leave);
  home.addEventListener('focus', () => {
    if (!hovering && home.matches(':focus-visible')) draw();
  });
  home.addEventListener('blur', () => {
    if (!hovering) stop();
  });
  reduced.addEventListener('change', () => {
    stop();
    if (hovering) draw();
  });
})();
