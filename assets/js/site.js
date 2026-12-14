/* 静岡ガイド: 表示の補助だけ（JS が無くても全情報を読める）。外部通信なし。 */
(function () {
  'use strict';

  /** 番号の連動: 地図の番号と索引の行を、同じ番号どうしでハイライトする */
  document.querySelectorAll('[data-linkgroup]').forEach(function (group) {
    var set = function (ref, on) {
      group.querySelectorAll('[data-ref="' + ref + '"]').forEach(function (el) {
        el.classList.toggle('is-examined', on);
      });
    };
    group.addEventListener('pointerover', function (e) {
      var el = e.target.closest('[data-ref]');
      if (el && group.contains(el)) set(el.getAttribute('data-ref'), true);
    });
    group.addEventListener('pointerout', function (e) {
      var el = e.target.closest('[data-ref]');
      if (el && group.contains(el)) set(el.getAttribute('data-ref'), false);
    });
    group.addEventListener('focusin', function (e) {
      var el = e.target.closest('[data-ref]');
      if (el) set(el.getAttribute('data-ref'), true);
    });
    group.addEventListener('focusout', function (e) {
      var el = e.target.closest('[data-ref]');
      if (el) set(el.getAttribute('data-ref'), false);
    });
  });

  /** 絞り込み: 2/26〜2/28 の曜日（定休日に当たるものを隠す）と、会場からの距離感 */
  document.querySelectorAll('.filters').forEach(function (bar) {
    var scope = document.querySelector(bar.getAttribute('data-target'));
    if (!scope) return;
    var entries = Array.prototype.slice.call(scope.querySelectorAll('.entry'));
    var groups = Array.prototype.slice.call(scope.querySelectorAll('[data-group]'));
    var count = bar.querySelector('.count');
    var state = { day: '', reach: '' };
    bar.classList.add('on');

    var apply = function () {
      var shown = 0;
      entries.forEach(function (li) {
        var ok = true;
        if (state.day && li.getAttribute('data-' + state.day) === 'x') ok = false;
        if (state.reach && li.getAttribute('data-reach') !== state.reach) ok = false;
        li.hidden = !ok;
        if (ok) shown += 1;
      });
      groups.forEach(function (g) {
        var any = g.querySelector('.entry:not([hidden])');
        g.hidden = !any;
      });
      if (count) {
        count.textContent = count.getAttribute('data-tpl').replace('{n}', shown).replace('{total}', entries.length);
      }
    };

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      var kind = btn.getAttribute('data-filter');
      var value = btn.getAttribute('data-value');
      var pressed = btn.getAttribute('aria-pressed') === 'true';
      bar.querySelectorAll('button[data-filter="' + kind + '"]').forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      if (!pressed) btn.setAttribute('aria-pressed', 'true');
      state[kind] = pressed ? '' : value;
      apply();
    });
    apply();
  });

  /** 狭い画面では、ナビの現在のシートが見える位置までスクロールしておく */
  document.querySelectorAll('.sheets').forEach(function (nav) {
    var cur = nav.querySelector('[aria-current="page"]');
    if (!cur || nav.scrollWidth <= nav.clientWidth) return;
    var x = cur.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
    nav.scrollLeft = Math.max(0, x - (nav.clientWidth - cur.offsetWidth) / 2);
  });

  /** 狭い画面では、地図を会場が中央に来る位置までスクロールしておく */
  document.querySelectorAll('.fig-scroll[data-center]').forEach(function (box) {
    if (box.scrollWidth <= box.clientWidth) return;
    var ratio = parseFloat(box.getAttribute('data-center')) || 0.5;
    box.scrollLeft = box.scrollWidth * ratio - box.clientWidth / 2;
  });
})();
