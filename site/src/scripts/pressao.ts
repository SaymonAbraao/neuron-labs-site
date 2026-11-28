// A distância ao centro define a inclinação das placas em torno do mesmo apoio.
(() => {
  const planes = document.querySelector<HTMLElement>('.planos')!;
  const travel = document.querySelector<HTMLElement>('.trajeto')!;
  const tip = document.querySelector<HTMLElement>('.ponta')!;
  const enabled = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  let active = false;
  let frame = 0;
  let last = 0;
  let bounds: DOMRect;
  let x = 0, y = 0, targetX = 0, targetY = 0, load = 0;

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    active = false;
    load = 0;
    tip.hidden = true;
    planes.classList.remove('pressionado');
    planes.style.removeProperty('--peso-x');
    planes.style.removeProperty('--peso-y');
  }

  function tick(now: number) {
    const step = Math.min(40, now - last);
    last = now;
    const follow = 1 - Math.exp(-step / 84);
    x += (targetX - x) * follow;
    y += (targetY - y) * follow;
    load += ((active ? 1 : 0) - load) * (1 - Math.exp(-step / 100));
    if (!active && load < .008) return reset();

    const u = Math.max(0, Math.min(1, (x - bounds.left) / bounds.width));
    const v = Math.max(0, Math.min(1, (y - bounds.top) / bounds.height));
    planes.style.setProperty('--peso-x', ((u - .5) * 6 * load).toFixed(2) + 'deg');
    planes.style.setProperty('--peso-y', ((.5 - v) * 6 * load).toFixed(2) + 'deg');
    tip.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    const moving = Math.abs(x - targetX) + Math.abs(y - targetY) > .18;
    frame = (!active || moving || load < .998) ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function press(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || !enabled.matches || document.documentElement.classList.contains('em-intro')) return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (!active) {
      bounds = travel.getBoundingClientRect();
      if (!load) { x = targetX; y = targetY; }
      active = true;
      tip.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      tip.hidden = false;
      planes.classList.add('pressionado');
    }
    wake();
  }

  planes.addEventListener('pointermove', press, {passive:true});
  planes.addEventListener('pointerleave', () => {
    if (!active) return;
    active = false;
    tip.hidden = true;
    wake();
  });
  window.addEventListener('scroll', () => { if (load || active) reset(); }, {passive:true});
  window.addEventListener('resize', reset);
  window.addEventListener('blur', reset);
  document.addEventListener('iniciomontagem', reset);
  enabled.addEventListener('change', reset);
})();
