// lzd1221.github.io — 首页筛选 / 搜索
(function () {
  'use strict';

  var searchEl = document.getElementById('q');
  var chipsEl = document.getElementById('chips');
  var countEl = document.getElementById('count');
  var gridEl = document.getElementById('grid');
  if (!gridEl) return;

  var cards = Array.prototype.slice.call(gridEl.querySelectorAll('.card'));
  var activeCat = 'all';

  function refresh() {
    var q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var okCat = activeCat === 'all' || card.getAttribute('data-cat') === activeCat;
      var hay = (card.getAttribute('data-search') || '').toLowerCase();
      var okQ = !q || hay.indexOf(q) !== -1;
      var show = okCat && okQ;
      card.style.display = show ? '' : 'none';
      if (show) shown++;
    });
    if (countEl) countEl.textContent = '共 ' + shown + ' / ' + cards.length + ' 个仓库';
  }

  if (chipsEl) {
    chipsEl.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      chipsEl.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      activeCat = chip.getAttribute('data-cat') || 'all';
      refresh();
    });
  }
  if (searchEl) searchEl.addEventListener('input', refresh);
  refresh();
})();
