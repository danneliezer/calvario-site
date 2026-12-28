(function () {
  'use strict';

  var PIX_KEY = 'generosidade@calvario.org.br';

  /* ------------------------------------------------------------------
     Header com borda/sombra sutil ao rolar a página
     ------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* ------------------------------------------------------------------
     Menu Mobile acessível
     ------------------------------------------------------------------ */
  var menuBtn = document.getElementById('mobile-menu-btn');
  var drawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('menu-open', open);
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960 && menuBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     Declaração de Visão expansível
     ------------------------------------------------------------------ */
  var visionToggle = document.getElementById('vision-toggle');
  var visionPanel = document.getElementById('vision-full');

  if (visionToggle && visionPanel) {
    visionToggle.addEventListener('click', function () {
      var expanded = visionToggle.getAttribute('aria-expanded') === 'true';
      var nextState = !expanded;
      visionToggle.setAttribute('aria-expanded', nextState ? 'true' : 'false');
      visionPanel.setAttribute('aria-hidden', nextState ? 'false' : 'true');
      visionPanel.classList.toggle('is-expanded', nextState);
      visionToggle.textContent = nextState
        ? 'Recolher Declaração de Visão'
        : 'Ler a Declaração de Visão completa';
    });
  }

  /* ------------------------------------------------------------------
     Copiar chave PIX com fallback seguro para iframes/navegadores antigos
     ------------------------------------------------------------------ */
  var copyBtn = document.getElementById('copy-pix-btn');
  var copyFeedback = document.getElementById('copy-feedback');
  var resetTimer = null;

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function showCopyResult(success) {
    if (!copyBtn || !copyFeedback) return;
    if (resetTimer) {
      window.clearTimeout(resetTimer);
    }

    if (success) {
      copyBtn.classList.add('is-copied');
      copyBtn.textContent = 'Chave copiada';
      copyFeedback.textContent = 'Chave PIX copiada: ' + PIX_KEY;
    } else {
      copyFeedback.textContent = 'Selecione e copie manualmente: ' + PIX_KEY;
    }

    resetTimer = window.setTimeout(function () {
      copyBtn.classList.remove('is-copied');
      copyBtn.textContent = 'Copiar chave PIX';
    }, 3200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(PIX_KEY).then(
          function () {
            showCopyResult(true);
          },
          function () {
            showCopyResult(fallbackCopy(PIX_KEY));
          }
        );
      } else {
        showCopyResult(fallbackCopy(PIX_KEY));
      }
    });
  }

  /* ------------------------------------------------------------------
     Revelação sutil ao entrar na tela (respeita prefers-reduced-motion)
     ------------------------------------------------------------------ */
  var revealNodes = document.querySelectorAll('.reveal');
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -12px 0px' }
    );
    revealNodes.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
