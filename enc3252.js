// Features the Strategy page through Dec 13, 2026. From midnight Eastern on
// Dec 14, hides the ENC 3252 button and moves Strategy behind the other pages.
(function () {
  var END = Date.UTC(2026, 11, 14, 5); // Dec 14, 2026, 12:00 a.m. Eastern
  if (Date.now() < END) return;
  var style = document.createElement('style');
  style.textContent = '[data-enc3252]{display:none!important}';
  document.head.appendChild(style);
  var nav = document.querySelector('.top nav');
  if (!nav) return;
  var links = [].slice.call(nav.querySelectorAll('a'));
  var strategy = links.filter(function (a) { return a.textContent.trim() === 'Strategy'; })[0];
  var pages = links.filter(function (a) {
    return a !== strategy && (/\.html$/.test(a.getAttribute('href')) || a.hasAttribute('aria-current'));
  });
  var last = pages[pages.length - 1];
  if (strategy && last) last.insertAdjacentElement('afterend', strategy);
})();
