(function () {
  'use strict';

  var i18nStore = window.PORTFOLIO_I18N;
  var projectsStore = window.PORTFOLIO_PROJECTS;
  var currentLang = i18nStore ? i18nStore.detectLanguage() : 'en';
  var resumeLang = currentLang;

  function getNested(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function getSavedTheme() {
    try {
      var t = localStorage.getItem('portfolio_theme');
      if (t === 'light' || t === 'dark') return t;
    } catch (_) {}
    return 'auto';
  }

  function applyTheme(mode) {
    if (mode === 'light' || mode === 'dark') {
      document.documentElement.setAttribute('data-theme', mode);
      try {
        localStorage.setItem('portfolio_theme', mode);
      } catch (_) {}
    } else {
      document.documentElement.removeAttribute('data-theme');
      try {
        localStorage.removeItem('portfolio_theme');
      } catch (_) {}
    }
    updateThemeButton();
  }

  function updateThemeButton() {
    var btn = document.getElementById('theme-toggle');
    if (!btn || !i18nStore) return;
    var dict = i18nStore[currentLang];
    var mode = getSavedTheme();
    var label = mode === 'light'
      ? dict.nav.themeLight
      : mode === 'dark'
        ? dict.nav.themeDark
        : dict.nav.themeAuto;
    btn.textContent = '';
    btn.appendChild(createThemeIconSvg(mode));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  function createThemeIconSvg(mode) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon-inline');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    if (mode === 'light') {
      var sun = document.createElementNS(ns, 'circle');
      sun.setAttribute('cx', '8');
      sun.setAttribute('cy', '8');
      sun.setAttribute('r', '3');
      var rays = document.createElementNS(ns, 'path');
      rays.setAttribute('d', 'M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1');
      svg.appendChild(sun);
      svg.appendChild(rays);
    } else if (mode === 'dark') {
      var moon = document.createElementNS(ns, 'path');
      moon.setAttribute('d', 'M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z');
      svg.appendChild(moon);
    } else {
      var screen = document.createElementNS(ns, 'rect');
      screen.setAttribute('x', '2');
      screen.setAttribute('y', '2.5');
      screen.setAttribute('width', '12');
      screen.setAttribute('height', '8.5');
      screen.setAttribute('rx', '1.5');
      var base = document.createElementNS(ns, 'path');
      base.setAttribute('d', 'M5.5 13.5h5');
      var stand = document.createElementNS(ns, 'path');
      stand.setAttribute('d', 'M8 11v2.5');
      svg.appendChild(screen);
      svg.appendChild(base);
      svg.appendChild(stand);
    }
    return svg;
  }

  function createIconSvg(kind) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon-inline');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    var p1 = document.createElementNS(ns, 'path');
    if (kind === 'external') {
      p1.setAttribute('d', 'M5.5 3.5h7v7');
      var p2 = document.createElementNS(ns, 'path');
      p2.setAttribute('d', 'M12.5 3.5l-8 8');
      svg.appendChild(p1);
      svg.appendChild(p2);
    } else {
      p1.setAttribute('d', 'M3.5 8h9');
      var p2a = document.createElementNS(ns, 'path');
      p2a.setAttribute('d', 'M8.5 4l4 4-4 4');
      svg.appendChild(p1);
      svg.appendChild(p2a);
    }
    return svg;
  }

  function createCmmDiagramSvg(altText) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 360 210');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', altText);
    svg.style.width = '100%';
    svg.style.height = '100%';

    var boxes = [
      { x: 18, y: 24, w: 94, h: 48, title: 'C-- Source', sub: 'teste.txt' },
      { x: 133, y: 24, w: 94, h: 48, title: 'Flex Lexer', sub: 'main.l' },
      { x: 248, y: 24, w: 94, h: 48, title: 'Bison LALR', sub: 'parser.y' },
      { x: 64, y: 122, w: 112, h: 52, title: 'Scope Hash', sub: 'HASH_SIZE = 211' },
      { x: 204, y: 122, w: 124, h: 52, title: '3-Address Code', sub: 't0 = 3 > 2' }
    ];

    function addLine(x1, y1, x2, y2) {
      var line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      line.setAttribute('stroke', 'currentColor');
      line.setAttribute('stroke-opacity', '0.45');
      line.setAttribute('stroke-width', '2');
      svg.appendChild(line);
    }

    addLine(112, 48, 133, 48);
    addLine(227, 48, 248, 48);
    addLine(180, 72, 120, 122);
    addLine(295, 72, 266, 122);
    addLine(176, 148, 204, 148);

    boxes.forEach(function (b, idx) {
      var rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', b.x);
      rect.setAttribute('y', b.y);
      rect.setAttribute('width', b.w);
      rect.setAttribute('height', b.h);
      rect.setAttribute('rx', '6');
      rect.setAttribute('fill', idx === 4 ? 'var(--accent-soft)' : 'var(--surface)');
      rect.setAttribute('stroke', idx === 4 ? 'var(--accent)' : 'var(--border-strong)');
      rect.setAttribute('stroke-width', '1.5');
      svg.appendChild(rect);

      var t1 = document.createElementNS(ns, 'text');
      t1.setAttribute('x', b.x + b.w / 2);
      t1.setAttribute('y', b.y + 21);
      t1.setAttribute('text-anchor', 'middle');
      t1.setAttribute('fill', 'var(--text)');
      t1.setAttribute('font-size', '11.5');
      t1.setAttribute('font-weight', '500');
      t1.textContent = b.title;
      svg.appendChild(t1);

      var t2 = document.createElementNS(ns, 'text');
      t2.setAttribute('x', b.x + b.w / 2);
      t2.setAttribute('y', b.y + 37);
      t2.setAttribute('text-anchor', 'middle');
      t2.setAttribute('fill', 'var(--text-muted)');
      t2.setAttribute('font-size', '9.5');
      t2.setAttribute('font-family', 'var(--font-mono)');
      t2.textContent = b.sub;
      svg.appendChild(t2);
    });

    return svg;
  }

  function buildProjectCard(project, lang, dict, isFeatured) {
    var copy = project[lang] || project.en;
    var card = document.createElement('article');
    card.className = 'project-card' + (isFeatured ? ' is-featured' : '');

    var thumbLink = document.createElement('a');
    thumbLink.href = project.url;
    thumbLink.className = 'project-thumb' + (project.thumbClass ? ' ' + project.thumbClass : '');
    thumbLink.setAttribute('aria-label', copy.title);

    if (project.previewType === 'cmm-diagram') {
      var svgWrap = document.createElement('div');
      svgWrap.className = 'project-thumb-svg';
      svgWrap.appendChild(createCmmDiagramSvg(copy.alt));
      thumbLink.appendChild(svgWrap);
    } else if (project.image) {
      var img = document.createElement('img');
      img.src = project.image;
      img.alt = copy.alt;
      img.loading = 'lazy';
      thumbLink.appendChild(img);
    }

    var body = document.createElement('div');
    body.className = 'project-body';

    var h3 = document.createElement('h3');
    var titleLink = document.createElement('a');
    titleLink.href = project.url;
    titleLink.textContent = copy.title;
    h3.appendChild(titleLink);

    var summary = document.createElement('p');
    summary.className = 'project-summary';
    summary.textContent = copy.summary;

    var tagsList = document.createElement('ul');
    tagsList.className = 'tag-list';
    (project.tags || []).forEach(function (tagText) {
      var li = document.createElement('li');
      li.className = 'tag';
      li.textContent = tagText;
      tagsList.appendChild(li);
    });

    var linksRow = document.createElement('div');
    linksRow.className = 'project-links';

    var caseLink = document.createElement('a');
    caseLink.href = project.url;
    caseLink.textContent = dict.home.cardCaseStudy;
    caseLink.appendChild(createIconSvg('arrow-right'));

    var repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'secondary-link';
    repoLink.textContent = dict.home.cardRepo;
    repoLink.appendChild(createIconSvg('external'));

    linksRow.appendChild(caseLink);
    linksRow.appendChild(repoLink);

    body.appendChild(h3);
    body.appendChild(summary);
    body.appendChild(tagsList);
    body.appendChild(linksRow);

    card.appendChild(thumbLink);
    card.appendChild(body);
    return card;
  }

  function renderHomeProjects(lang, dict) {
    if (!projectsStore) return;

    var deSection = document.getElementById('de-projects-section');
    var deGrid = document.getElementById('de-projects-grid');
    if (deSection && deGrid) {
      deGrid.textContent = '';
      if (Array.isArray(projectsStore.dataEngineering) && projectsStore.dataEngineering.length > 0) {
        var deList = projectsStore.dataEngineering;
        deList.forEach(function (proj, idx) {
          deGrid.appendChild(buildProjectCard(proj, lang, dict, idx === 0 && deList.length % 2 === 1));
        });
        deSection.hidden = false;
      } else {
        deSection.hidden = true;
      }
    }

    var addGrid = document.getElementById('additional-projects-grid');
    if (addGrid && Array.isArray(projectsStore.additional)) {
      addGrid.textContent = '';
      var addList = projectsStore.additional;
      addList.forEach(function (proj, idx) {
        addGrid.appendChild(buildProjectCard(proj, lang, dict, idx === 0 && addList.length % 2 === 1));
      });
    }
  }

  function applyLanguage(lang) {
    if (!i18nStore || !i18nStore[lang]) return;
    currentLang = lang;
    var dict = i18nStore[lang];

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    var pageKey = document.body.getAttribute('data-page');
    if (pageKey && dict.meta && dict.meta[pageKey]) {
      document.title = dict.meta[pageKey].title;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', dict.meta[pageKey].description);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = getNested(dict, key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var val = getNested(dict, key);
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      var val = getNested(dict, key);
      if (typeof val === 'string') {
        el.setAttribute('alt', val);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    updateThemeButton();
    renderHomeProjects(lang, dict);
    syncResumeViewer(resumeLang, dict);
  }

  function syncResumeViewer(pdfLang, dict) {
    var stage = document.getElementById('resume-viewer-stage');
    if (!stage) return;

    var fileName = pdfLang === 'pt' ? 'resume-pt.pdf' : 'resume-en.pdf';
    var downloadName = pdfLang === 'pt'
      ? 'Guilherme-Azevedo-Curriculo-PT.pdf'
      : 'Guilherme-Azevedo-Resume-EN.pdf';
    var pdfHref = '../assets/resume/' + fileName;
    var embedSrc = pdfHref + '#view=FitH';
    var ariaLabel = pdfLang === 'pt' ? dict.about.pdfAriaPt : dict.about.pdfAriaEn;

    document.querySelectorAll('[data-resume-lang-btn]').forEach(function (btn) {
      var isSelected = btn.getAttribute('data-resume-lang-btn') === pdfLang;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    var fileLabel = document.getElementById('resume-file-label');
    if (fileLabel) fileLabel.textContent = fileName;

    var openLink = document.getElementById('resume-open-link');
    if (openLink) openLink.setAttribute('href', pdfHref);

    var downloadLink = document.getElementById('resume-download-link');
    if (downloadLink) {
      downloadLink.setAttribute('href', pdfHref);
      downloadLink.setAttribute('download', downloadName);
    }

    var fallbackOpen = document.getElementById('resume-fallback-open');
    if (fallbackOpen) fallbackOpen.setAttribute('href', pdfHref);

    var fallbackDownload = document.getElementById('resume-fallback-download');
    if (fallbackDownload) {
      fallbackDownload.setAttribute('href', pdfHref);
      fallbackDownload.setAttribute('download', downloadName);
    }

    var obj = stage.querySelector('object.resume-embed');
    if (!obj) return;

    obj.setAttribute('aria-label', ariaLabel);
    if (obj.getAttribute('data') === embedSrc) return;

    // Recreate <object> so browsers reload the swapped PDF instead of caching the prior data stream.
    var newObj = document.createElement('object');
    newObj.className = 'resume-embed';
    newObj.setAttribute('type', 'application/pdf');
    newObj.setAttribute('data', embedSrc);
    newObj.setAttribute('aria-label', ariaLabel);

    while (obj.firstChild) {
      newObj.appendChild(obj.firstChild);
    }
    stage.replaceChild(newObj, obj);
  }

  function setupLightbox() {
    var dialog = document.getElementById('lightbox');
    if (!dialog) return;

    var stage = dialog.querySelector('#lightbox-stage');
    var lbCaption = dialog.querySelector('#lightbox-caption');
    var closeBtn = dialog.querySelector('#lightbox-close');

    function clearStage() {
      if (stage) stage.textContent = '';
    }

    document.querySelectorAll('.zoomable-figure .figure-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var figure = trigger.closest('.zoomable-figure');
        var img = trigger.querySelector('img');
        var captionEl = figure ? figure.querySelector('.fig-text') : null;
        if (!img || !stage) return;

        clearStage();
        var fullImg = document.createElement('img');
        fullImg.src = img.src;
        fullImg.alt = img.alt;
        stage.appendChild(fullImg);

        if (lbCaption) {
          lbCaption.textContent = captionEl ? captionEl.textContent : img.alt;
        }
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dialog.close();
      });
    }

    dialog.addEventListener('close', clearStage);

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang !== 'en' && nextLang !== 'pt') return;
        try {
          localStorage.setItem('portfolio_lang', nextLang);
        } catch (_) {}
        applyLanguage(nextLang);
      });
    });

    document.querySelectorAll('[data-resume-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextPdfLang = btn.getAttribute('data-resume-lang-btn');
        if (nextPdfLang !== 'en' && nextPdfLang !== 'pt') return;
        resumeLang = nextPdfLang;
        if (i18nStore && i18nStore[currentLang]) {
          syncResumeViewer(resumeLang, i18nStore[currentLang]);
        }
      });
    });

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = getSavedTheme();
        var next = cur === 'auto' ? 'light' : cur === 'light' ? 'dark' : 'auto';
        applyTheme(next);
      });
    }

    applyLanguage(currentLang);
    setupLightbox();
  });
})();
