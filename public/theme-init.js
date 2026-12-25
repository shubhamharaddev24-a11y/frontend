(function () {
  try {
    if (localStorage.getItem('theme_explicit') === '1' && localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
