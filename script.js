/* ============================================================================
   VORTEX WINDOW TINT — small bit of JavaScript
   Only two jobs: (1) the mobile menu open/close, (2) the year in the footer.
   You almost never need to touch this file.
   ============================================================================ */
(function () {
  // --- Mobile menu toggle ---
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    // Close the menu after tapping a link
    document.querySelectorAll('.mobile-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Auto-update the copyright year ---
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
