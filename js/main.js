// 1. Nome com letras animadas + estrela de 8 pontas
(function initHeroTitle() {
  const starPoints = (() => {
    const radii = [50, 26, 42, 26, 50, 26, 42, 26];
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const b = a + Math.PI / 8;
      pts.push(
        `${(Math.cos(a) * radii[i]).toFixed(1)},${(Math.sin(a) * radii[i]).toFixed(1)}`,
        `${(Math.cos(b) * 9).toFixed(1)},${(Math.sin(b) * 9).toFixed(1)}`
      );
    }
    return pts.join(' ');
  })();

  const STAR = `<svg class="star" viewBox="-50 -50 100 100" aria-hidden="true"><polygon fill="#007C4B" points="${starPoints}"/></svg>`;

  let letterIndex = 0;
  function renderLetters(text) {
    return [...text]
      .map(
        (char) =>
          `<span class="l" style="animation-delay:${(letterIndex++ * 0.28).toFixed(2)}s">${char}</span>`
      )
      .join('');
  }

  document.getElementById('r1').innerHTML = renderLetters('caique');
  document.getElementById('st').innerHTML = STAR;
  document.getElementById('r2').innerHTML = renderLetters('andrade');
})();

// 2. Tela interativa para riscar com o mouse / toque no hero
(function initDrawingCanvas() {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('draw');
  const ctx = canvas.getContext('2d');

  const LIFE_MS = 8000;
  const COLORS = ['#007C4B', '#4D4D4D', '#96FC62'];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let strokes = [];
  let currentStroke = null;
  let lastPointTime = 0;
  let isAnimating = false;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);

  function addPoint(event) {
    if (event.target.closest('nav, .hint a')) return;

    const rect = hero.getBoundingClientRect();
    const now = performance.now();

    if (!currentStroke || now - lastPointTime > 140) {
      const kind = Math.random() < 0.2 ? 2 : Math.random() < 0.5 ? 0 : 1;
      currentStroke = { k: kind, p: [] };
      strokes.push(currentStroke);
    }

    lastPointTime = now;
    currentStroke.p.push({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      t: now,
      j: [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]
    });

    if (!isAnimating) {
      isAnimating = true;
      requestAnimationFrame(drawFrame);
    }
  }

  function drawFrame(now) {
    ctx.clearRect(0, 0, width, height);
    strokes = strokes.filter((s) => now - s.p[s.p.length - 1].t < LIFE_MS);

    for (const stroke of strokes) {
      for (let i = 1; i < stroke.p.length; i++) {
        const a = stroke.p[i - 1];
        const b = stroke.p[i];
        const alpha = Math.max(0, 1 - (now - b.t) / LIFE_MS);

        ctx.globalAlpha = alpha * (stroke.k === 2 ? 0.45 : 0.85);
        ctx.strokeStyle = COLORS[stroke.k];
        ctx.lineCap = 'round';

        if (stroke.k === 2) {
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        } else {
          for (let q = 0; q < 3; q++) {
            ctx.lineWidth = q ? 0.8 : 1.8;
            const offset = (q ? 2.5 : 0) * b.j[q];
            ctx.beginPath();
            ctx.moveTo(a.x + offset, a.y + offset * 0.6);
            ctx.lineTo(b.x + offset, b.y + offset * 0.6);
            ctx.stroke();
          }
        }
      }
    }

    ctx.globalAlpha = 1;
    if (strokes.length) {
      requestAnimationFrame(drawFrame);
    } else {
      isAnimating = false;
    }
  }

  hero.addEventListener('pointermove', addPoint);
  hero.addEventListener('pointerdown', addPoint);
})();

// 3. Renderização da grade de projetos e controle do modal
(function initProjects() {
  const grid = document.getElementById('grid');
  const dialog = document.getElementById('dlg');
  const dlgMedia = document.getElementById('dlg-media');
  const dlgTag = document.getElementById('dt');
  const dlgTitle = document.getElementById('dh');
  const dlgDesc = document.getElementById('dp');
  const dlgLink = document.getElementById('dlg-link');
  const dlgClose = document.getElementById('dlg-close');

  const projetos = window.PROJETOS || [];

  function openProject(project) {
    dlgTag.textContent = project.categoria;
    dlgTitle.textContent = project.titulo;
    dlgDesc.textContent = project.descricao;

    dlgMedia.innerHTML = '';
    if (project.imagem) {
      const img = document.createElement('img');
      img.src = project.imagem;
      img.alt = project.titulo;
      dlgMedia.appendChild(img);
      dlgMedia.hidden = false;
    } else {
      dlgMedia.hidden = true;
    }

    if (project.link) {
      dlgLink.href = project.link;
      dlgLink.hidden = false;
    } else {
      dlgLink.removeAttribute('href');
      dlgLink.hidden = true;
    }

    dialog.showModal();
  }

  projetos.forEach((project) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';

    const thumb = document.createElement('div');
    thumb.className = 'th';
    if (project.imagem) {
      const img = document.createElement('img');
      img.src = project.imagem;
      img.alt = project.titulo;
      img.loading = 'lazy';
      thumb.appendChild(img);
    } else {
      thumb.textContent = '[imagem do projeto]';
    }

    const tag = document.createElement('span');
    tag.className = 'tg';
    tag.textContent = project.categoria;

    const title = document.createElement('h3');
    title.textContent = project.titulo;

    const summary = document.createElement('p');
    summary.textContent = project.resumo;

    card.append(thumb, tag, title, summary);
    card.addEventListener('click', () => openProject(project));
    grid.appendChild(card);
  });

  dlgClose.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
})();
