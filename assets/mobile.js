/* ============================================================
   ZAKARIA HADI — PORTFOLIO
   Mobile single-page fallback · rebuilt from content by book.js
   ============================================================ */
(function () {
  'use strict';

  const host = document.getElementById('mobile');
  if (!host) return;

  window.buildMobile = function (c, spreads, ACCENTS) {
    const p = c.person;
    let html = '';

    html += '<header class="m-cover">' +
      '<div class="emblem">' + p.initials + '</div>' +
      '<h1>' + p.first + '<br>' + p.last + '</h1>' +
      '<div class="m-title">' + c.cover.role + '</div>' +
      '<a class="m-ds" href="Design System.html">' + c.ui.designSystem + ' &#8599;</a>' +
      '</header>';

    const nav = ['<nav class="m-nav">'];
    spreads.forEach(s => {
      nav.push('<a href="#m-' + s.key + '">' + s.title + '</a>');
      html += '<section class="m-section" id="m-' + s.key + '" style="--section:' + ACCENTS[s.key] + '">' +
        '<div class="m-page">' + s.left + '</div>' +
        '<div class="m-page">' + s.right + '</div>' +
        '</section>';
    });
    nav.push('</nav>');

    html += '<footer class="m-foot"><span class="diamond"></span><p>' + c.afterword.foot + '</p></footer>';

    host.innerHTML = nav.join('') + html;
  };
})();
