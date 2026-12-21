(function () {
  'use strict';
  var M = window.MOADALAT;
  var current = [];
  function $(s) { return document.querySelector(s); }
  function tex(src) {
    try { return window.katex.renderToString(src, { output: 'mathml', throwOnError: false }); }
    catch (e) { return src; }
  }
  function build() {
    var op = $('#op').value, level = $('#level').value, n = parseInt($('#count').value, 10);
    current = M.makeSheet(op, level, n);
    var list = $('#problems');
    list.innerHTML = '';
    current.forEach(function (p) {
      var li = document.createElement('li');
      li.setAttribute('data-a', p.a); li.setAttribute('data-b', p.b);
      li.setAttribute('data-op', p.op); li.setAttribute('data-answer', p.answer);
      var box = document.createElement('span');
      box.innerHTML = tex(p.tex + '\\square');
      li.appendChild(box);
      list.appendChild(li);
    });
    var key = $('#answers');
    key.innerHTML = '';
    current.forEach(function (p) {
      var li = document.createElement('li');
      li.textContent = M.toAr(p.answer);
      key.appendChild(li);
    });
    var names = { add: 'جمع', sub: 'طرح', mul: 'ضرب', div: 'قسمة', mixed: 'مختلط' };
    var lv = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };
    $('#sheetName').textContent = names[op] + ' · ' + lv[level] + ' · ' + M.toAr(n) + ' مسألة';
  }
  $('#gen').addEventListener('click', build);
  $('#toggleKey').addEventListener('click', function () {
    var k = $('#keyCard');
    k.hidden = !k.hidden;
    this.textContent = k.hidden ? 'ورقة الإجابات' : 'إخفاء الإجابات';
  });
  $('#printBtn').addEventListener('click', function () { window.print(); });
  ['op', 'level', 'count'].forEach(function (id) { $('#' + id).addEventListener('change', build); });
  build();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
