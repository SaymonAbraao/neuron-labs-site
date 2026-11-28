(() => {
  const one = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
  const project = one('.projeto');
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
      const box = replay.getBoundingClientRect();
      const replayVisible = !reduced.matches && box.top >= 0 && box.bottom <= window.innerHeight;
      (replayVisible ? replay : one('#oferta')).focus({preventScroll:true});
    }
    skipIntro.hidden = true;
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
    const hero = one('.abertura').getBoundingClientRect();
    // O mesmo catálogo começa no centro da área azul visível e termina em origem.
    const visibleBottom = Math.min(window.innerHeight, hero.bottom + window.scrollY);
    const centerY = (Math.max(0, hero.top + window.scrollY) + visibleBottom) / 2;
    const centerX = (hero.left + hero.right) / 2;
    travel.style.setProperty('--centro-x', (centerX - start.left - start.width / 2) * end.width / start.width + 'px');
    travel.style.setProperty('--centro-y', (centerY - start.top - window.scrollY - start.height / 2) * end.height / start.height + 'px');
    geometry = {
      dx: start.left - end.left, dy: start.top - end.top,
      scaleX: start.width / end.width, scaleY: start.height / end.height,
      distance: Math.max(1, Math.min(project.getBoundingClientRect().top + window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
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
    document.dispatchEvent(new Event('iniciomontagem'));
    // A remoção normal vem do último keyframe. O prazo também cobre animações desativadas.
    introEnd = setTimeout(finishIntro, 5500);
  }

  // Com movimento reduzido, a abertura fica estática e o catálogo continua acessível na seção.
  const stillSheet = one('.folha').cloneNode(true) as HTMLElement;
  stillSheet.hidden = true;
  origin.append(stillSheet);
  function setMotion() {
    const isStatic = reduced.matches;
    document.body.classList.toggle('movimento', !isStatic);
    if (isStatic && document.activeElement === replay) one('#oferta').focus({preventScroll:true});
    replay.hidden = isStatic;
    one('.estatica').hidden = isStatic;
    stillSheet.hidden = !isStatic;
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
  one('.convite').addEventListener('animationend', event => {
    if (event.animationName === 'entrar-oferta') finishIntro();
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

  one('.vistas').hidden = false;
  const views = [...document.querySelectorAll<HTMLButtonElement>('[data-vista]')];
  views.forEach(button => button.addEventListener('click', () => {
    const detail = button.dataset.vista === 'detalhe';
    dock.classList.toggle('detalhe', detail);
    one('.encaixe .tipo-vista').textContent = detail ? 'Detalhe da madeira' : 'Vista da peça';
    one<HTMLImageElement>('.encaixe .peca').alt = detail
      ? 'Detalhe ampliado dos veios e da junção das bases do banco'
      : 'Banco de madeira com assento curvo e duas bases entrelaçadas';
    views.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));

})();
