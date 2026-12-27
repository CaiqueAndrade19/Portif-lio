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

// 3. Carrossel de folhas de papel no scroll (estilo justinesoulie.fr) + Página vertical do projeto (estilo Ponpon Mania)
(function initPaperProjects() {
  const projetos = window.PROJETOS || [];
  if (!projetos.length) return;

  const track = document.getElementById('proj-track');
  const stage = document.getElementById('sheets-stage');
  const workNames = document.getElementById('work-names');
  const workNamesOpen = document.getElementById('work-names-open');
  const activeTitle = document.getElementById('active-title');
  const activeCat = document.getElementById('active-cat');
  const counterEl = document.getElementById('proj-counter');
  const prevBtn = document.getElementById('proj-prev');
  const nextBtn = document.getElementById('proj-next');

  track.style.setProperty('--proj-count', String(projetos.length));

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  // Cria as folhas de papel 3:4
  const sheetEls = projetos.map((proj, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'paper-sheet';
    btn.dataset.index = String(idx);
    btn.setAttribute('aria-label', `Abrir projeto ${proj.titulo}`);

    const surface = document.createElement('div');
    surface.className = 'paper-surface';

    const img = document.createElement('img');
    img.src = proj.capa || proj.imagem || '';
    img.alt = proj.titulo;
    img.draggable = false;

    const creases = document.createElement('span');
    creases.className = 'paper-creases';
    creases.setAttribute('aria-hidden', 'true');

    surface.append(img, creases);
    btn.appendChild(surface);

    btn.addEventListener('mouseenter', () => {
      if (Math.abs(idx - smoothIndex) < 0.4) {
        workNames.classList.add('is-hovered');
      }
    });
    btn.addEventListener('mouseleave', () => {
      workNames.classList.remove('is-hovered');
    });

    btn.addEventListener('click', () => {
      if (Math.abs(idx - smoothIndex) < 0.38) {
        openProjectView(idx);
      } else {
        scrollToProjectIndex(idx);
      }
    });

    stage.appendChild(btn);
    return btn;
  });

  // Scroll vertical + arraste horizontal com mouse/toque -> progresso suave entre as folhas
  let targetIndex = 0;
  let smoothIndex = 0;
  let currentDisplayedIdx = -1;
  let rafId = null;

  let isPointerDown = false;
  let isDragging = false;
  let dragPointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseIndex = 0;
  let dragTargetIndex = 0;
  let lastMoveX = 0;
  let lastMoveTime = 0;
  let dragVelocityPx = 0;
  let axisLocked = null;
  let suppressNextClick = false;
  let overrideTargetIndex = null;
  let ignoreScrollEventsUntil = 0;

  function getSheetSpacing() {
    const vw = window.innerWidth;
    return vw < 700 ? vw * 0.72 : Math.min(vw * 0.41, 500);
  }

  function isTrackPinned() {
    const rect = track.getBoundingClientRect();
    return rect.top <= 4 && rect.bottom >= window.innerHeight - 4;
  }

  function indexToScrollY(idx) {
    const clamped = clamp(idx, 0, projetos.length - 1);
    const scrollable = track.offsetHeight - window.innerHeight;
    const trackTop = window.scrollY + track.getBoundingClientRect().top;
    return projetos.length > 1
      ? trackTop + (clamped / (projetos.length - 1)) * scrollable
      : trackTop;
  }

  function computeTargetFromScroll() {
    if (projetos.length <= 1) return 0;
    const rect = track.getBoundingClientRect();
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0;
    const progressed = clamp(-rect.top / scrollable, 0, 1);
    return progressed * (projetos.length - 1);
  }

  function scrollToProjectIndex(idx) {
    const clamped = clamp(idx, 0, projetos.length - 1);
    if (isTrackPinned()) {
      overrideTargetIndex = null;
      window.scrollTo({ top: indexToScrollY(clamped), behavior: 'smooth' });
    } else {
      overrideTargetIndex = clamped;
      requestUpdate();
    }
  }

  function updateCaption(idx) {
    if (idx === currentDisplayedIdx) return;
    currentDisplayedIdx = idx;
    const proj = projetos[idx];
    activeTitle.textContent = proj.titulo;
    activeCat.textContent = proj.categoria;
    counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(
      projetos.length
    ).padStart(2, '0')}`;
  }

  function renderSheets() {
    if (isDragging) {
      targetIndex = dragTargetIndex;
    } else if (overrideTargetIndex !== null) {
      targetIndex = overrideTargetIndex;
    } else {
      targetIndex = computeTargetFromScroll();
    }

    const lerpFactor = isDragging ? 0.28 : 0.13;
    const diff = targetIndex - smoothIndex;
    smoothIndex += diff * lerpFactor;
    if (Math.abs(diff) < 0.0008) {
      smoothIndex = targetIndex;
    }

    const velocity = targetIndex - smoothIndex;
    const spacing = getSheetSpacing();

    const nearest = clamp(Math.round(smoothIndex), 0, projetos.length - 1);
    updateCaption(nearest);

    if (Math.abs(velocity) > 0.16) {
      workNames.classList.add('is-moving');
    } else {
      workNames.classList.remove('is-moving');
    }

    sheetEls.forEach((el, i) => {
      const d = i - smoothIndex;
      const absD = Math.abs(d);

      const tx = d * spacing;
      const tz = -absD * 95;
      // Perspectiva lateral das folhas vizinhas + ondulação/inclinação de papel durante o movimento
      const rotY = clamp(d * -17 + velocity * -24, -42, 42);
      const rotZ = clamp(d * 1.1 + velocity * -5.2, -7, 7);
      const rotX = clamp(Math.abs(velocity) * 4.5, 0, 8);
      const scale = clamp(1 - absD * 0.06, 0.84, 1);
      const opacity = clamp(1 - Math.max(0, absD - 1.35) * 1.25, 0, 1);

      el.style.transform = `translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(
        1
      )}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(
        2
      )}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(20 - Math.round(absD * 5));
      el.style.pointerEvents = opacity < 0.15 ? 'none' : 'auto';
      el.classList.toggle('is-active', absD < 0.42);
    });

    if (isDragging || Math.abs(targetIndex - smoothIndex) > 0.0008) {
      rafId = requestAnimationFrame(renderSheets);
    } else {
      rafId = null;
    }
  }

  function requestUpdate() {
    if (pview && !pview.hidden) return;
    if (!rafId) {
      rafId = requestAnimationFrame(renderSheets);
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!isDragging && performance.now() > ignoreScrollEventsUntil) {
        if (overrideTargetIndex !== null && isTrackPinned()) {
          overrideTargetIndex = null;
        }
      }
      requestUpdate();
    },
    { passive: true }
  );
  window.addEventListener('resize', requestUpdate);

  prevBtn.addEventListener('click', () => {
    scrollToProjectIndex(Math.round(smoothIndex) - 1);
  });
  nextBtn.addEventListener('click', () => {
    scrollToProjectIndex(Math.round(smoothIndex) + 1);
  });
  workNamesOpen.addEventListener('click', () => {
    openProjectView(clamp(Math.round(smoothIndex), 0, projetos.length - 1));
  });

  // Clicar e arrastar para os lados (mouse e touch)
  stage.addEventListener(
    'click',
    (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressNextClick = false;
      }
    },
    true
  );

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isPointerDown = true;
    isDragging = false;
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragBaseIndex = smoothIndex;
    dragTargetIndex = smoothIndex;
    lastMoveX = e.clientX;
    lastMoveTime = performance.now();
    dragVelocityPx = 0;
    axisLocked = e.pointerType === 'touch' ? null : 'x';
  });

  stage.addEventListener('pointermove', (e) => {
    if (!isPointerDown || e.pointerId !== dragPointerId) return;

    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;

    if (!axisLocked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (axisLocked === 'y') {
        isPointerDown = false;
        dragPointerId = null;
        return;
      }
    }

    if (!isDragging && Math.abs(dx) > 6) {
      isDragging = true;
      suppressNextClick = true;
      stage.classList.add('is-dragging');
      workNames.classList.remove('is-hovered');
      try {
        stage.setPointerCapture(e.pointerId);
      } catch (_) {}
    }

    if (!isDragging) return;

    const now = performance.now();
    const dt = Math.max(1, now - lastMoveTime);
    const instVx = (e.clientX - lastMoveX) / dt;
    dragVelocityPx = dragVelocityPx * 0.55 + instVx * 0.45;
    lastMoveX = e.clientX;
    lastMoveTime = now;

    const spacing = getSheetSpacing();
    const maxIdx = projetos.length - 1;
    const rawIdx = dragBaseIndex - dx / (spacing * 0.85);
    let boundedIdx = rawIdx;
    if (rawIdx < 0) {
      boundedIdx = rawIdx * 0.25;
    } else if (rawIdx > maxIdx) {
      boundedIdx = maxIdx + (rawIdx - maxIdx) * 0.25;
    }
    dragTargetIndex = clamp(boundedIdx, -0.32, maxIdx + 0.32);

    if (isTrackPinned()) {
      ignoreScrollEventsUntil = now + 80;
      window.scrollTo({
        top: indexToScrollY(clamp(dragTargetIndex, 0, maxIdx)),
        behavior: 'instant'
      });
    }

    requestUpdate();
  });

  function finishDrag(e) {
    if (!isPointerDown || e.pointerId !== dragPointerId) return;
    isPointerDown = false;
    dragPointerId = null;

    try {
      if (stage.hasPointerCapture(e.pointerId)) {
        stage.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}

    stage.classList.remove('is-dragging');

    if (!isDragging) return;
    isDragging = false;

    const now = performance.now();
    const vx = now - lastMoveTime > 90 ? 0 : dragVelocityPx;
    const projected = dragTargetIndex - (vx * 180) / getSheetSpacing();
    const snappedIdx = clamp(Math.round(projected), 0, projetos.length - 1);

    if (isTrackPinned()) {
      overrideTargetIndex = null;
      ignoreScrollEventsUntil = now + 80;
      window.scrollTo({
        top: indexToScrollY(snappedIdx),
        behavior: 'instant'
      });
    } else {
      overrideTargetIndex = snappedIdx;
    }

    requestUpdate();

    setTimeout(() => {
      suppressNextClick = false;
    }, 80);
  }

  stage.addEventListener('pointerup', finishDrag);
  stage.addEventListener('pointercancel', finishDrag);

  // Render inicial
  renderSheets();

  // =========================================================
  // 4. Visualização completa do projeto (modelo Ponpon Mania vertical)
  // =========================================================
  const pview = document.getElementById('project-view');
  const pviewScroll = document.getElementById('pview-scroll');
  const pviewBack = document.getElementById('pview-back');
  const pvCover = document.getElementById('pv-cover');
  const pvTitle = document.getElementById('pv-title');
  const pvSub = document.getElementById('pv-sub');
  const pvDesc = document.getElementById('pv-desc');
  const pvLink = document.getElementById('pv-link');
  const pvCredits = document.getElementById('pv-credits');
  const pvWide = document.getElementById('pv-wide');
  const pvChapTitle = document.getElementById('pv-chapter-title');
  const pvChapText = document.getElementById('pv-chapter-text');
  const pvSq1 = document.getElementById('pv-sq-1');
  const pvSq2 = document.getElementById('pv-sq-2');
  const pvBoard1 = document.getElementById('pv-board-1');
  const pvBoard2 = document.getElementById('pv-board-2');
  const pvNextBtn = document.getElementById('pv-next-btn');
  const pvNextTitle = document.getElementById('pv-next-title');
  const pvNextCat = document.getElementById('pv-next-cat');
  const pvProgressFill = document.getElementById('pv-progress-fill');

  let activeProjectIdx = 0;
  let lastFocusedTrigger = null;
  let closeTimer = null;
  let savedScrollY = 0;
  const revealEls = Array.from(pview.querySelectorAll('.pv-reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
        }
      });
    },
    { root: pviewScroll, threshold: 0.12 }
  );

  function refreshRevealObserver() {
    revealEls.forEach((el) => {
      revealObserver.unobserve(el);
      el.classList.remove('is-inview');
    });
    requestAnimationFrame(() => {
      revealEls.forEach((el) => revealObserver.observe(el));
    });
  }

  function populateProjectView(idx) {
    activeProjectIdx = idx;
    const proj = projetos[idx];
    const nextIdx = (idx + 1) % projetos.length;
    const nextProj = projetos[nextIdx];

    pview.style.setProperty('--p-panel-bg', proj.corPainel || '#007C4B');
    pview.style.setProperty('--p-panel-fg', proj.textoPainel || '#FFFFFF');
    pview.style.setProperty('--p-chap-bg', proj.corCapitulo || '#F87801');
    pview.style.setProperty('--p-chap-fg', proj.textoCapitulo || '#FFFFFF');

    const coverSrc = proj.capa || proj.imagem || '';
    pvCover.src = coverSrc;
    pvCover.alt = `Capa do projeto ${proj.titulo}`;

    pvTitle.textContent = proj.titulo;
    pvSub.textContent = proj.categoria;
    pvDesc.textContent = proj.descricao;

    if (proj.link) {
      pvLink.href = proj.link;
      pvLink.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = proj.textoLink || 'ver projeto online';
      pvLink.appendChild(span);
      pvLink.hidden = false;
    } else {
      pvLink.removeAttribute('href');
      pvLink.hidden = true;
    }

    pvCredits.innerHTML = '';
    (proj.creditos || []).forEach((cred) => {
      const item = document.createElement('div');
      item.className = 'pview-credit-item';
      const b = document.createElement('b');
      b.textContent = cred.rotulo;
      const s = document.createElement('span');
      s.textContent = cred.valor;
      item.append(b, s);
      pvCredits.appendChild(item);
    });

    const gal = proj.galeria || {};
    pvWide.src = gal.principal || coverSrc;
    pvWide.alt = `${proj.titulo} — apresentação principal`;

    pvChapTitle.textContent = proj.capituloTitulo || 'Conceito & Processo';
    pvChapText.textContent = proj.capituloTexto || proj.resumo || '';

    const sq = gal.duplaQuadrada || [];
    pvSq1.src = sq[0] || coverSrc;
    pvSq1.alt = `${proj.titulo} — destaque visual 1`;
    pvSq2.src = sq[1] || coverSrc;
    pvSq2.alt = `${proj.titulo} — destaque visual 2`;

    const boards = gal.duplaProcesso || [];
    pvBoard1.src = boards[0] || coverSrc;
    pvBoard1.alt = `${proj.titulo} — estudo de processo 1`;
    pvBoard2.src = boards[1] || coverSrc;
    pvBoard2.alt = `${proj.titulo} — estudo de processo 2`;

    pvNextTitle.textContent = nextProj.titulo;
    pvNextCat.textContent = nextProj.categoria;

    pviewScroll.scrollTop = 0;
    pvProgressFill.style.width = '0%';
    if (!pview.hidden) {
      refreshRevealObserver();
    }
  }

  function openProjectView(idx) {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    savedScrollY = window.scrollY;
    lastFocusedTrigger = document.activeElement;
    pview.hidden = false;
    pview.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    populateProjectView(idx);

    requestAnimationFrame(() => {
      pview.classList.add('is-visible');
      pviewBack.focus({ preventScroll: true });
    });
  }

  function closeProjectView() {
    if (pview.hidden) return;
    pview.classList.remove('is-visible');
    pview.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    window.scrollTo({ top: savedScrollY, behavior: 'instant' });

    closeTimer = setTimeout(() => {
      pview.hidden = true;
      closeTimer = null;
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus({ preventScroll: true });
      }
    }, 280);
  }

  pviewBack.addEventListener('click', closeProjectView);

  pvNextBtn.addEventListener('click', () => {
    const nextIdx = (activeProjectIdx + 1) % projetos.length;
    populateProjectView(nextIdx);
  });

  pviewScroll.addEventListener(
    'wheel',
    (e) => {
      const atTop = pviewScroll.scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        pviewScroll.scrollTop + pviewScroll.clientHeight >= pviewScroll.scrollHeight - 1 &&
        e.deltaY > 0;
      if (atTop || atBottom) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  pviewScroll.addEventListener(
    'scroll',
    () => {
      const maxScroll = pviewScroll.scrollHeight - pviewScroll.clientHeight;
      const pct = maxScroll > 0 ? (pviewScroll.scrollTop / maxScroll) * 100 : 0;
      pvProgressFill.style.width = `${clamp(pct, 0, 100).toFixed(1)}%`;
    },
    { passive: true }
  );

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !pview.hidden) {
      closeProjectView();
    }
  });
})();
