(function () {
  var btn = document.getElementById('ds-theme-toggle');
  if (!btn) return;

  var icon = btn.querySelector('i');

  function syncUI(theme) {
    var isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    if (icon) {
      icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  var current = document.documentElement.getAttribute('data-theme') || 'light';
  syncUI(current);

  btn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('ds-theme', next);
    } catch (e) {}
    syncUI(next);
  });
})();
