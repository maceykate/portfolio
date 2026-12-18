(function () {
  [].forEach.call(document.querySelectorAll('.poster .names'), function (n) {
    [].slice.call(n.childNodes).forEach(function (c) {
      if (c.nodeType === 3 && c.textContent.trim()) { var s = document.createElement('span'); s.style.whiteSpace = 'nowrap'; s.textContent = c.textContent; n.replaceChild(s, c); }
      else if (c.nodeType === 1 && c.tagName !== 'I') c.style.whiteSpace = 'nowrap';
      if (c.nodeType === 1 && c.tagName === 'I') n.insertBefore(document.createTextNode(' '), c.nextSibling);
    });
  });
  function fit() {
    [].forEach.call(document.querySelectorAll('.poster .big'), function (b) {
      var col = b.closest('.col') || b.parentNode, W = col.clientWidth;
      b.style.fontSize = '100px'; b.style.display = 'inline-block';
      var w = b.getBoundingClientRect().width;
      b.style.fontSize = Math.min(100 * W / w, Math.max(innerHeight * 0.34, 150), 320) + 'px'; b.style.display = 'block';
    });
  }
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 100); });
  var ready = document.fonts && document.fonts.load ? document.fonts.load('100px Anton') : Promise.resolve();
  ready.then(fit, fit);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fit); else fit();
})();
