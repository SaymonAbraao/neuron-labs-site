(() => {
  const one = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
  const palco = one('.area-montagem');
  const origin = one('.origem');
  const dock = one('.encaixe');
  const travel = one('.trajeto');
  const replay = one('.repetir');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const limit = (value: number) => Math.max(0, Math.min(1, value));
  let geometry: { dx: number; dy: number; scaleX: number; scaleY: number; distance: number };
  let frame = 0;
  const root = document.documentElement;
  const skipIntro = one('.pular-montagem');
  let introEnd: ReturnType<typeof setTimeout>;
  function finishIntro() {
    clearTimeout(introEnd);
    root.classList.remove('preparar', 'em-intro');
    if (document.activeElement === skipIntro) {
      replay.hidden = reduced.matches;
      const box = replay.getBoundingClientRect();
      const replayVisible = !reduced.matches && box.top >= 0 && box.bottom <= window.innerHeight;
      (replayVisible ? replay : one('#oferta')).focus({preventScroll:true});
    }
    skipIntro.hidden = true;
    replay.hidden = reduced.matches;
  }

  // Os dois espaços permanecem no fluxo. Só a cópia visual muda de posição.
  function paint() {
    frame = 0;
    if (reduced.matches || !geometry) return;
    const progress = limit(window.scrollY / geometry.distance);
    const eased = progress * progress * (3 - 2 * progress);
    const open = 1 - eased;
    const scaleX = 1 + (geometry.scaleX - 1) * open;
    const scaleY = 1 + (geometry.scaleY - 1) * open;
    travel.style.transform = 'translate(' + geometry.dx * open + 'px,' +
      geometry.dy * open + 'px) scale(' + scaleX + ',' + scaleY + ')';
    travel.style.setProperty('--aberto', open.toFixed(4));
    if (window.scrollY > 8 && root.classList.contains('em-intro')) finishIntro();
  }

  function measure() {
    const start = origin.getBoundingClientRect();
    const end = dock.getBoundingClientRect();
    // O desenho parte do centro da amostra; a oferta ocupa uma coluna independente.
    const area = palco.getBoundingClientRect();
    const centerX = area.left + area.width / 2;
    const centerY = area.top + area.height / 2;
    travel.style.setProperty('--centro-x', (centerX - start.left - start.width / 2) * end.width / start.width + 'px');
    travel.style.setProperty('--centro-y', (centerY - start.top - start.height / 2) * end.height / start.height + 'px');
    geometry = {
      dx: start.left - end.left, dy: start.top - end.top,
      scaleX: start.width / end.width, scaleY: start.height / end.height,
      distance: Math.max(1, Math.min(area.height * .8, window.innerHeight * .45))
    };
    paint();
  }

  function requestPaint() {
    if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
  }

  function assemble() {
    finishIntro();
    if (reduced.matches) return;
    measure();
    void travel.offsetWidth;
    root.classList.add('em-intro');
    skipIntro.hidden = false;
    replay.hidden = true;
    document.dispatchEvent(new Event('iniciomontagem'));
    // A remoção normal vem do último keyframe. O prazo também cobre animações desativadas.
    introEnd = setTimeout(finishIntro, 5500);
  }

  function setMotion() {
    const isStatic = reduced.matches;
    document.body.classList.toggle('movimento', !isStatic);
    if (isStatic && document.activeElement === replay) one('#oferta').focus({preventScroll:true});
    replay.hidden = isStatic;
    if (isStatic) {
      finishIntro();
      travel.style.removeProperty('transform');
      travel.style.removeProperty('--aberto');
    } else {
      measure();
      if (window.scrollY <= 8 && !location.hash) assemble();
      else finishIntro();
    }
  }
  reduced.addEventListener('change', setMotion);
  window.addEventListener('scroll', requestPaint, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
  new ResizeObserver(measure).observe(one('.hero-layout'));
  document.fonts.ready.then(measure);
  travel.querySelectorAll('[data-traco], [data-legenda]').forEach(group => {
    Array.from(group.children).forEach((stroke, i) => {
      if (stroke instanceof SVGElement) stroke.style.setProperty('--atraso', (i * .026).toFixed(3) + 's');
    });
  });
  setMotion();
  one('.palco').addEventListener('animationend', event => {
    if (event.animationName === 'sair-do-centro') finishIntro();
  });
  skipIntro.addEventListener('click', finishIntro);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && root.classList.contains('em-intro')) finishIntro();
  });
  document.addEventListener('focusin', event => {
    if (event.target !== skipIntro && root.classList.contains('em-intro')) finishIntro();
  });
  replay.addEventListener('click', () => {
    if (window.scrollY > 24) window.scrollTo(0, 0);
    assemble();
    skipIntro.focus({preventScroll:true});
  });

})();
