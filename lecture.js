(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsBox = document.getElementById('dots');
  const counter = document.getElementById('counter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const chapterBadge = document.getElementById('mastChapter');
  const themeButtons = Array.from(document.querySelectorAll('[data-mode]'));
  const total = slides.length;
  let current = 0;

  /* ==================== THEME SWITCHING ==================== */
  function setTheme(mode) {
    const valid = themeButtons.find((b) => b.dataset.mode === mode) || themeButtons[0];
    document.documentElement.dataset.theme = valid.dataset.mode;
    themeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === valid)));
    try {
      const url = new URL(location.href);
      url.searchParams.set('theme', valid.dataset.mode);
      history.replaceState(null, '', url);
    } catch (e) {}
  }
  themeButtons.forEach((b) => b.addEventListener('click', () => setTheme(b.dataset.mode)));
  setTheme(new URLSearchParams(location.search).get('theme'));

  /* ==================== DOTS & TOC ==================== */
  const tocModal = document.getElementById('tocModal');
  const tocList = document.getElementById('tocList');
  const tocOpenBtn = document.getElementById('tocOpenBtn');
  const tocCloseBtn = document.getElementById('tocCloseBtn');

  slides.forEach((slide, i) => {
    const title = slide.dataset.title || `${i + 1}페이지`;

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.title = `${i + 1}. ${title}`;
    dot.setAttribute('aria-label', `${i + 1}페이지: ${title}`);
    dot.addEventListener('click', () => show(i));
    dotsBox.appendChild(dot);

    if (tocList) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'toc-item';
      item.innerHTML = `<span class="toc-num">${String(i + 1).padStart(2, '0')}</span><span>${title}</span>`;
      item.addEventListener('click', () => {
        show(i);
        closeModal(tocModal);
      });
      tocList.appendChild(item);
    }
  });

  const dots = Array.from(dotsBox.children);
  const tocItems = tocList ? Array.from(tocList.children) : [];

  function pauseMedia(slide) {
    slide.querySelectorAll('video, audio').forEach((m) => m.pause());
  }

  function animateSlide(slide) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window.gsap === 'undefined') return;
    const targets = slide.querySelectorAll('.anim-in');
    if (!targets.length) return;
    window.gsap.killTweensOf(targets);
    window.gsap.fromTo(
      targets,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, stagger: 0.055, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }

  function show(i, skipHash) {
    if (i < 0) i = 0;
    if (i >= total) i = total - 1;
    slides[current].classList.remove('active');
    dots[current].classList.remove('on');
    dots[current].setAttribute('aria-selected', 'false');
    if (tocItems[current]) tocItems[current].classList.remove('current');
    pauseMedia(slides[current]);

    current = i;
    slides[current].classList.add('active');
    dots[current].classList.add('on');
    dots[current].setAttribute('aria-selected', 'true');
    if (tocItems[current]) tocItems[current].classList.add('current');

    counter.textContent = `${current + 1} / ${total}`;
    if (chapterBadge) chapterBadge.textContent = slides[current].dataset.title || '';
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
    window.scrollTo({ top: 0, behavior: 'instant' });
    animateSlide(slides[current]);

    if (!skipHash) {
      try {
        history.replaceState(null, '', location.pathname + location.search + '#' + (current + 1));
      } catch (e) {}
    }
  }

  prevBtn.addEventListener('click', () => show(current - 1));
  nextBtn.addEventListener('click', () => show(current + 1));

  /* ==================== HASH LINKS & KEYBOARD ==================== */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const n = parseInt(a.getAttribute('href').slice(1), 10);
    if (!isNaN(n) && n >= 1 && n <= total) {
      e.preventDefault();
      show(n - 1);
    }
  });

  window.addEventListener('hashchange', () => {
    const n = parseInt((location.hash || '').replace('#', ''), 10);
    if (!isNaN(n) && n >= 1 && n <= total && n - 1 !== current) show(n - 1, true);
  });

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (tocOpenBtn) tocOpenBtn.addEventListener('click', () => openModal(tocModal));
  if (tocCloseBtn) tocCloseBtn.addEventListener('click', () => closeModal(tocModal));
  if (tocModal) {
    tocModal.addEventListener('click', (e) => {
      if (e.target === tocModal) closeModal(tocModal);
    });
  }

  const promptModal = document.getElementById('promptModal');
  const promptCloseBtn = document.getElementById('promptCloseBtn');
  if (promptCloseBtn) promptCloseBtn.addEventListener('click', () => closeModal(promptModal));
  if (promptModal) {
    promptModal.addEventListener('click', (e) => {
      if (e.target === promptModal) closeModal(promptModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(tocModal);
      closeModal(promptModal);
      return;
    }
    if (
      (tocModal && tocModal.classList.contains('open')) ||
      (promptModal && promptModal.classList.contains('open'))
    ) return;
    const tgt = e.target && typeof e.target.closest === 'function' ? e.target : null;
    if (
      e.altKey || e.ctrlKey || e.metaKey ||
      (tgt && tgt.closest('video, audio, input, select, textarea')) ||
      (e.key === ' ' && tgt && tgt.closest('button, a'))
    ) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      show(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      show(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      show(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      show(total - 1);
    } else if (e.key === 'g' || e.key === 'G') {
      openModal(tocModal);
    }
  });

  /* ==================== FONT SIZE CONTROL ==================== */
  let fs = 18;
  function applyFs() {
    document.documentElement.style.setProperty('--fs', fs + 'px');
  }
  document.getElementById('fontDown').addEventListener('click', () => {
    fs = Math.max(15, fs - 1);
    applyFs();
  });
  document.getElementById('fontUp').addEventListener('click', () => {
    fs = Math.min(23, fs + 1);
    applyFs();
  });

  /* ==================== INTERACTIVE 1: PREP CHECKLIST (PAGE 2) ==================== */
  const prepCards = Array.from(document.querySelectorAll('.prep-card'));
  const prepFill = document.getElementById('prepBarFill');
  const prepText = document.getElementById('prepStatusText');
  function updatePrepMeter() {
    if (!prepCards.length || !prepFill || !prepText) return;
    const done = prepCards.filter((c) => c.classList.contains('checked')).length;
    prepFill.style.width = `${Math.round((done / prepCards.length) * 100)}%`;
    prepText.textContent = done === prepCards.length
      ? `준비 완료 (${done}/${prepCards.length}) — 바로 1강 시작 가능`
      : `사전 준비 체크: ${done} / ${prepCards.length}`;
  }
  prepCards.forEach((card) => {
    const btn = card.querySelector('.prep-check-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const checked = card.classList.toggle('checked');
      btn.setAttribute('aria-pressed', String(checked));
      btn.textContent = checked ? '✓ 준비 완료됨' : '준비 완료 체크';
      updatePrepMeter();
    });
  });
  updatePrepMeter();

  /* ==================== INTERACTIVE 2: STORYBOARD ID SIMULATOR (PAGE 8) ==================== */
  const simTrack = document.getElementById('simTrack');
  const simStatus = document.getElementById('simStatus');
  const simSwapBtn = document.getElementById('simSwapBtn');
  const simVerBtn = document.getElementById('simVerBtn');
  const simResetBtn = document.getElementById('simResetBtn');
  if (simTrack) {
    let swapped = false;
    let ver = 'V71';
    const baseScenes = [
      { id: 'S01', label: '사옥 오프닝', dur: '13초' },
      { id: 'S02', label: '고객 인터뷰', dur: '15초' },
      { id: 'S03', label: '메시지 카드', dur: '10초' },
      { id: 'S04', label: '서류 고충', dur: '12초' },
      { id: 'S05', label: '자동 수집 카드', dur: '10초' }
    ];
    function renderSim() {
      const order = swapped
        ? [baseScenes[0], baseScenes[1], baseScenes[4], baseScenes[3], baseScenes[2]]
        : baseScenes;
      simTrack.innerHTML = order.map((s, idx) => {
        const highlight = (swapped && (s.id === 'S03' || s.id === 'S05')) || (ver === 'V71' && s.id === 'S03');
        return `<div class="sim-node ${highlight ? 'changed' : ''}">
          <strong>${s.id}</strong>
          <span>#${idx + 1} · ${s.label}</span>
          <span>${s.dur} · ${ver}</span>
        </div>`;
      }).join('');
      if (simStatus) {
        simStatus.textContent = swapped
          ? `순서 변경 적용됨 (S03 ↔ S05 교체) · 현재 버전 ${ver} — 고유 ID가 그대로라 파일이 덮어씌워지지 않는다.`
          : `기본 순서 (S01 → S05) · 현재 정본 버전 ${ver} (KB 콘티 전체 S01~S20, V71 기준)`;
      }
    }
    if (simSwapBtn) simSwapBtn.addEventListener('click', () => { swapped = !swapped; renderSim(); });
    if (simVerBtn) simVerBtn.addEventListener('click', () => { ver = ver === 'V71' ? 'V70' : 'V71'; renderSim(); });
    if (simResetBtn) simResetBtn.addEventListener('click', () => { swapped = false; ver = 'V71'; renderSim(); });
    renderSim();
  }

  /* ==================== INTERACTIVE 3: BACKGROUND FOCUS TOGGLE (PAGE 11) ==================== */
  const focusBtns = Array.from(document.querySelectorAll('[data-bg-mode]'));
  const spotlightStage = document.getElementById('consistencyStage');
  const spotlightImg = document.getElementById('consistencyImg');
  const spotlightCap = document.getElementById('consistencyCap');
  if (focusBtns.length && spotlightStage && spotlightImg) {
    focusBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.bgMode;
        focusBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (mode === 'plate') {
          spotlightImg.src = spotlightImg.dataset.plateSrc;
          spotlightImg.alt = '인물 배치 전 미리 고정해 둔 금융회사 사무실 배경 화면';
          spotlightStage.classList.remove('show-zones');
          if (spotlightCap) spotlightCap.textContent = '1단계 · 배경 공간 먼저 고정 — 금융회사 사무실, 뒤 듀얼 모니터·차트, 유리창 채광을 미리 정해둔다.';
        } else if (mode === 'anchors') {
          spotlightImg.src = spotlightImg.dataset.sceneSrc;
          spotlightImg.alt = 'S09 단일 장면에서 배경 일관성 요소가 강조된 화면';
          spotlightStage.classList.add('show-zones');
          if (spotlightCap) spotlightCap.textContent = '2단계 · 단일 장면(S09) 배경 앵커 확인 — 인물 뒤 모니터·차트·KB 로고·사무실 채광이 미리 정한 공간과 일치한다.';
        } else {
          spotlightImg.src = spotlightImg.dataset.sceneSrc;
          spotlightImg.alt = 'S09 단일 장면 완성본 — 인물과 금융 사무실 환경 일관성';
          spotlightStage.classList.remove('show-zones');
          if (spotlightCap) spotlightCap.textContent = '3단계 · 단일 장면 통합 보기(S09) — A·B·C·D 모든 인물이 같은 톤의 금융 사무실 안에 자연스럽게 놓인다.';
        }
      });
    });
  }

  /* ==================== INTERACTIVE 4: 8-CLIP NLE TIMELINE (PAGE 16) ==================== */
  const nleClips = Array.from(document.querySelectorAll('.nle-clip'));
  const nleInfo = document.getElementById('nleInspector');
  if (nleClips.length && nleInfo) {
    function selectClip(btn) {
      nleClips.forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
      const id = btn.dataset.clipId;
      const type = btn.dataset.clipType;
      const dur = btn.dataset.clipDur;
      const trans = btn.dataset.clipTrans;
      const desc = btn.dataset.clipDesc;
      nleInfo.innerHTML = `
        <div><strong>${id}</strong> <span class="badge accent">${type}</span> · <b>${dur}</b> · 전환: ${trans}</div>
        <div>${desc}</div>
      `;
    }
    nleClips.forEach((c) => c.addEventListener('click', () => selectClip(c)));
    selectClip(nleClips[0]);
  }

  /* ==================== INTERACTIVE 5: TOOL DIRECTORY FILTER & PROMPT MODAL (PAGE 21) ==================== */
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const toolCards = Array.from(document.querySelectorAll('.tool-card'));
  if (filterTabs.length && toolCards.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.cat;
        filterTabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
        toolCards.forEach((card) => {
          card.hidden = cat !== 'all' && card.dataset.cat !== cat;
        });
      });
    });
  }

  const promptTitle = document.getElementById('promptModalTitle');
  const promptPre = document.getElementById('promptModalPre');
  const promptDownloadLink = document.getElementById('promptModalDownload');
  const promptCopyBtn = document.getElementById('promptCopyBtn');

  document.querySelectorAll('[data-prompt-src]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const src = btn.dataset.promptSrc;
      const label = btn.dataset.promptTitle || '예시 지시문';
      if (promptTitle) promptTitle.textContent = `${label} — 예시 지시문`;
      if (promptDownloadLink) {
        promptDownloadLink.href = src;
        promptDownloadLink.setAttribute('download', src.split('/').pop());
      }
      if (promptPre) promptPre.textContent = '지시문을 불러오는 중...';
      openModal(promptModal);
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error('load failed');
        const text = await res.text();
        if (promptPre) promptPre.textContent = text;
      } catch (e) {
        if (promptPre) promptPre.textContent = `파일 경로: ${src}\n다운로드 버튼을 눌러 예시 지시문 파일을 직접 내려받을 수 있습니다.`;
      }
    });
  });

  if (promptCopyBtn && promptPre) {
    promptCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(promptPre.textContent);
        const orig = promptCopyBtn.textContent;
        promptCopyBtn.textContent = '✓ 복사 완료';
        setTimeout(() => { promptCopyBtn.textContent = orig; }, 1600);
      } catch (e) {}
    });
  }

  /* ==================== INIT ==================== */
  const start = parseInt((location.hash || '').replace('#', ''), 10);
  show(isNaN(start) ? 0 : start - 1, true);
})();
