/* Light / dark theme.
   Loaded in <head> without defer so the page never flashes the wrong colours.
   With no saved choice it follows the device setting; the header button saves a choice. */
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; }
  }
  function system() { return media && media.matches ? 'light' : 'dark'; }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', theme === 'light' ? '#F6F8F7' : '#0E0E0E');
    var btn = document.getElementById('theme-btn');
    if (btn) btn.setAttribute('aria-label', theme === 'light' ? 'Passa al tema scuro' : 'Passa al tema chiaro');
  }

  apply(saved() || system());

  if (media) {
    var onChange = function () { if (!saved()) apply(system()); };
    if (media.addEventListener) media.addEventListener('change', onChange); else if (media.addListener) media.addListener(onChange);
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme'));
    var btn = document.getElementById('theme-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  });
})();
