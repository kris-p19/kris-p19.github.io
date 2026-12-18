(function () {
  'use strict';

  // เงาใต้ header เมื่อเลื่อนหน้า + ปุ่มกลับขึ้นด้านบน
  var header = document.getElementById('header');
  var topBtn = document.getElementById('scroll-top');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (topBtn) topBtn.classList.toggle('active', y > 300);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);

  if (topBtn) {
    topBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // ค้นหา -> Google site search (จำกัดเฉพาะโดเมนนี้)
  var form = document.getElementById('site-search');
  if (form) {
    form.addEventListener('submit', function () {
      var q = document.getElementById('site-search-q').value.trim().slice(0, 100);
      document.getElementById('site-search-hidden').value = 'site:fintechxhub.com ' + q;
    });
  }

  // ปิดเมนูมือถือเมื่อกด Esc และคืนโฟกัสให้ปุ่มเปิดเมนู
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var nav = document.getElementById('siteNav');
    var toggler = document.querySelector('.navbar-toggler');
    if (nav && nav.classList.contains('show') && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      if (toggler) toggler.focus();
    }
  });
})();
