/* مُعادَلات — توليد مسائل (نقي، بلا DOM) */
(function (factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else window.MOADALAT = api;
})(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  var LEVELS = {
    easy:   { add: [1, 9],     sub: [1, 9],     mul: [1, 5],   div: [1, 5] },
    medium: { add: [10, 99],   sub: [10, 99],   mul: [2, 9],   div: [2, 9] },
    hard:   { add: [100, 999], sub: [100, 999], mul: [3, 12],  div: [3, 12] }
  };
  function randInt(min, max, rnd) {
    var r = rnd || Math.random;
    return min + Math.floor(r() * (max - min + 1));
  }
  function makeProblem(op, level, rnd) {
    var L = LEVELS[level] || LEVELS.easy;
    var kind = op === 'mixed' ? ['add', 'sub', 'mul', 'div'][randInt(0, 3, rnd)] : op;
    var a, b, ans, tex, sym;
    if (kind === 'add') {
      a = randInt(L.add[0], L.add[1], rnd); b = randInt(L.add[0], L.add[1], rnd);
      ans = a + b; sym = '+'; tex = '\\text{' + toAr(a) + '} + \\text{' + toAr(b) + '} = ';
    } else if (kind === 'sub') {
      a = randInt(L.sub[0], L.sub[1], rnd); b = randInt(L.sub[0], a, rnd);
      ans = a - b; sym = '-'; tex = '\\text{' + toAr(a) + '} - \\text{' + toAr(b) + '} = ';
    } else if (kind === 'mul') {
      a = randInt(L.mul[0], L.mul[1], rnd); b = randInt(L.mul[0], L.mul[1], rnd);
      ans = a * b; sym = 'x'; tex = '\\text{' + toAr(a) + '} \\times \\text{' + toAr(b) + '} = ';
    } else {
      b = randInt(Math.max(2, L.div[0]), Math.max(2, L.div[1]), rnd);
      ans = randInt(1, 9, rnd);
      a = b * ans; sym = 'div'; tex = '\\text{' + toAr(a) + '} \\div \\text{' + toAr(b) + '} = ';
    }
    return { op: kind, a: a, b: b, answer: ans, tex: tex, sym: sym };
  }
  function makeSheet(op, level, count, rnd) {
    var out = [];
    for (var i = 0; i < count; i++) out.push(makeProblem(op, level, rnd));
    return out;
  }
  return { toAr: toAr, LEVELS: LEVELS, randInt: randInt, makeProblem: makeProblem, makeSheet: makeSheet };
});
