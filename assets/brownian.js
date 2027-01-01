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

  function draw() {
    line.setAttribute('points', samplePath());
    home.append(svg);
    if (!reduced.matches) {
      // Reveal in time order, independent of each segment's vertical distance.
      svg.animate([{clipPath:'inset(0 100% 0 0)'}, {clipPath:'inset(0)'}], 650);
    }
  }

  home.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') draw();
  });
  home.addEventListener('pointerleave', () => svg.remove());
  home.addEventListener('focus', () => {
    if (home.matches(':focus-visible') && !svg.isConnected) draw();
  });
  home.addEventListener('blur', () => svg.remove());
})();
