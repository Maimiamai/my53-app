(function () {
  var MENU_ICON_D = 'M4 7h16M4 12h16M4 17h16';
  var CLOSE_ICON_D = 'M6 6l12 12M18 6l-12 12';
  var SCROLL_THRESHOLD = 280;

  function initMobileNav() {
    var btn = document.getElementById('nav-mobile-toggle');
    var panel = document.getElementById('nav-links-panel');
    if (!btn || !panel) return;

    var navRoot = btn.closest ? btn.closest('nav') : null;
    var labelEl = btn.querySelector('span');
    var iconPathEl = btn.querySelector('svg path');

    function setOpen(open) {
      if (open) {
        panel.classList.remove('hidden');
        panel.classList.add('flex');
        btn.setAttribute('aria-expanded', 'true');
        if (labelEl) labelEl.textContent = 'ปิด';
        if (iconPathEl) iconPathEl.setAttribute('d', CLOSE_ICON_D);
      } else {
        panel.classList.add('hidden');
        panel.classList.remove('flex');
        btn.setAttribute('aria-expanded', 'false');
        if (labelEl) labelEl.textContent = 'เมนู';
        if (iconPathEl) iconPathEl.setAttribute('d', MENU_ICON_D);
      }
    }

    btn.addEventListener('click', function () {
      setOpen(panel.classList.contains('hidden'));
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !panel.classList.contains('hidden')) {
        setOpen(false);
        btn.focus();
      }
    });

    document.addEventListener('click', function (ev) {
      if (panel.classList.contains('hidden')) return;
      if (navRoot && navRoot.contains(ev.target)) return;
      setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function initScrollTop() {
    if (document.getElementById('my53-scroll-top')) return;
    if (!document.body) return;

    var btn = document.createElement('button');
    btn.id = 'my53-scroll-top';
    btn.type = 'button';
    btn.className = 'no-print my53-scroll-top';
    btn.setAttribute('aria-label', 'กลับขึ้นด้านบน');
    btn.setAttribute('title', 'กลับขึ้นด้านบน');

    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    var path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M12 19V5M5 12l7-7 7 7');
    svg.appendChild(path);

    var span = document.createElement('span');
    span.textContent = 'ขึ้นบน';

    btn.appendChild(svg);
    btn.appendChild(span);
    document.body.appendChild(btn);

    function syncVisibility() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > SCROLL_THRESHOLD) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }

    btn.addEventListener('click', function () {
      var reduced = false;
      try {
        reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch (e) {
        reduced = false;
      }
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    window.addEventListener('scroll', syncVisibility, { passive: true });
    syncVisibility();
  }

  function boot() {
    initMobileNav();
    initScrollTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
