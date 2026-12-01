(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.navtoggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var fab = document.querySelector('.callfab');
  var foot = document.querySelector('.site-footer');
  if (fab && foot && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      fab.classList.toggle('hide', e[0].isIntersecting);
    }).observe(foot);
  }
})();
