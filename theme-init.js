// Runs before the first paint, so the page never flashes in the wrong theme.
(function () {
  var t = null;
  try {
    t = localStorage.getItem('lipidcat-theme');
  } catch (e) {
    /* storage blocked: follow the system */
  }
  var dark = t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
