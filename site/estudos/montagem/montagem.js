(() => {
  const one = selector => document.querySelector(selector);
  const project = one('.projeto');
  const origin = one('.origem');
  const dock = one('.encaixe');
  const travel = one('.trajeto');
  const replay = one('.repetir');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const limit = value => Math.max(0, Math.min(1, value));
  let geometry;
  let frame = 0;
  let introEnd;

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
    if (progress > .12) travel.classList.remove('montando');
  }

  function measure() {
    const start = origin.getBoundingClientRect();
    const end = dock.getBoundingClientRect();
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
    clearTimeout(introEnd);
    travel.classList.remove('montando');
    if (reduced.matches) return;
    void travel.offsetWidth;
    travel.classList.add('montando');
    introEnd = setTimeout(() => travel.classList.remove('montando'), 1650);
  }

  // Com movimento reduzido, a abertura fica estática e o catálogo continua acessível na seção.
  const stillSheet = one('.folha').cloneNode(true);
  stillSheet.hidden = true;
  origin.append(stillSheet);
  function setMotion() {
    const isStatic = reduced.matches;
    document.body.classList.toggle('movimento', !isStatic);
    replay.hidden = isStatic;
    one('.estatica').hidden = isStatic;
    stillSheet.hidden = !isStatic;
    if (isStatic) {
      clearTimeout(introEnd);
      travel.classList.remove('montando');
      travel.style.removeProperty('transform');
      travel.style.removeProperty('--aberto');
    } else {
      measure();
      if (window.scrollY < 32) assemble();
    }
  }
  reduced.addEventListener('change', setMotion);
  window.addEventListener('scroll', requestPaint, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
  new ResizeObserver(measure).observe(one('.hero-layout'));
  document.fonts.ready.then(measure);
  setMotion();
  replay.addEventListener('click', () => {
    if (window.scrollY > 24) window.scrollTo(0, 0);
    assemble();
  });

  one('.vistas').hidden = false;
  const views = [...document.querySelectorAll('[data-vista]')];
  views.forEach(button => button.addEventListener('click', () => {
    const detail = button.dataset.vista === 'detalhe';
    dock.classList.toggle('detalhe', detail);
    dock.querySelector('.tipo-vista').textContent = detail ? 'Detalhe da madeira' : 'Vista da peça';
    dock.querySelector('.peca').alt = detail
      ? 'Detalhe ampliado dos veios e da junção das bases do banco'
      : 'Banco de madeira com assento curvo e duas bases entrelaçadas';
    views.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));

  const dialog = one('dialog');
  const brief = one('#briefing');
  const draft = one('#rascunho');
  const status = one('.retorno');
  let opener;
  if (typeof dialog.showModal === 'function') {
    one('.corpo-dialogo').append(one('.brief-conteudo'));
    brief.hidden = true;
    function openBrief(from) {
      opener = from;
      if (!dialog.open) dialog.showModal();
      one('#titulo-brief').focus();
    }
    document.querySelectorAll('.brief-link').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        openBrief(link);
      });
    });
    one('.fechar').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      if (location.hash === '#briefing') history.replaceState(null, '', location.pathname + location.search);
      (opener || one('.brief-link')).focus({preventScroll:true});
    });
    const openFromHash = () => {
      if (location.hash === '#briefing') openBrief(one('.acao.brief-link'));
    };
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }
  const save = one('.salvar');
  save.hidden = false;
  save.addEventListener('click', () => {
    const summary = draft.value.trim();
    if (!summary) {
      status.textContent = 'Escreva uma ideia antes de baixar.';
      draft.focus();
      return;
    }
    const url = URL.createObjectURL(new Blob(['Meu projeto de site\n\n' + summary + '\n'], {type:'text/plain;charset=utf-8'}));
    const file = document.createElement('a');
    file.href = url;
    file.download = 'meu-projeto-de-site.txt';
    document.body.append(file);
    file.click();
    file.remove();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
    status.textContent = 'Download do rascunho solicitado.';
  });
  draft.addEventListener('input', () => {status.textContent = '';});
})();
