(function () {
  var root = document.documentElement;

  // ---------- Theme switch (dark by default, choice remembered) ----------
  function applyTheme(theme) {
    if (theme === 'light') root.dataset.theme = 'light';
    else delete root.dataset.theme;
    document.querySelectorAll('.theme-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setTheme === theme));
    });
  }
  var current = root.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme(current);
  document.querySelectorAll('.theme-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      applyTheme(b.dataset.setTheme);
      try { localStorage.setItem('theme', b.dataset.setTheme); } catch (e) {}
    });
  });

  // ---------- Mobile menu ----------
  var menu = document.getElementById('mobile-menu');
  var openBtn = document.getElementById('menu-open');
  var closeBtn = document.getElementById('menu-close');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    if (open && closeBtn) closeBtn.focus();
    else if (!open && openBtn) openBtn.focus({ preventScroll: true });
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  if (menu) {
    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && !menu.hidden) setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1100 && menu && !menu.hidden) setMenu(false);
  });

  // ---------- Highlight the nav link for the section in view ----------
  var links = document.querySelectorAll('nav[aria-label="Primary"] a, nav[aria-label="Mobile"] a');
  var ids = ['top', 'about', 'experience', 'projects', 'skills', 'contact'];
  function markActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      if (a.closest('nav[aria-label="Primary"]')) {
        a.style.background = on ? 'var(--surface-2)' : '';
        a.style.color = on ? 'var(--fg)' : 'var(--fg-2)';
      }
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) markActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  // ---------- Contact form: opens the visitor's email app ----------
  // TODO: replace with your real address (also update the mailto links in index.html).
  var CONTACT_EMAIL = 'your.email@example.com';
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      var subject = 'Portfolio enquiry from ' + name;
      var bodyText = msg + '\n\n— ' + name + ' (' + email + ')';
      window.location.href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
    });
  }
})();
