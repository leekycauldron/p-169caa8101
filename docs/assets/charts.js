// Small dependency-free SVG charts for the member pages. Each function returns a <figure>.
// Colours come from CSS variables (--s1, --s2, --c-mute) so light and dark themes both work.
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', W = 340;
  function S(tag, a, kids) {
    var n = document.createElementNS(NS, tag), k;
    for (k in a) if (a[k] !== null && a[k] !== undefined) n.setAttribute(k, a[k]);
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function H(tag, cls, text) {
    var n = document.createElement(tag); if (cls) n.className = cls;
    if (text) { if (window.Prep && Prep.say) Prep.say(text).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }); else n.textContent = text; }
    return n;
  }
  function neg(s) { return s.replace('-', '−'); }
  var FMT = {
    int: function (v) { return neg(Math.round(v).toLocaleString('en-US')); },
    usd: function (v) { return (v < 0 ? '−$' : '$') + Math.abs(v).toFixed(2); },
    pct: function (v) { return neg(v.toFixed(1) + '%'); },
    pct0: function (v) { return neg(Math.round(v) + '%'); },
    x: function (v) { return v.toFixed(1) + '×'; }
  };
  function T(x, y, str, cls, anchor) {
    var lines = String(str).split('\n');
    if (lines.length === 1) return S('text', { x: x, y: y, class: cls || null, 'text-anchor': anchor || 'middle' }, [str]);
    return S('text', { x: x, y: y, class: cls || null, 'text-anchor': anchor || 'middle' },
      lines.map(function (l, i) { return S('tspan', { x: x, dy: i ? 11 : 0 }, [l]); }));
  }
  function tip(node, text) { node.appendChild(S('title', {}, [text])); return node; }
  var COL = ['var(--s1)', 'var(--s2)'];

  function figure(o, svg, legend) {
    var f = H('figure', 'chart');
    f.appendChild(H('h3', null, o.title));
    if (o.sub) f.appendChild(H('div', 'note', o.sub));
    if (legend && legend.length > 1) {
      var lg = H('div', 'legend');
      legend.forEach(function (name, i) { var it = H('span'); var sw = H('i'); sw.style.background = COL[i]; it.appendChild(sw); it.appendChild(document.createTextNode(name)); lg.appendChild(it); });
      f.appendChild(lg);
    }
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', o.title + (o.sub ? '. ' + o.sub : ''));
    f.appendChild(svg);
    return f;
  }
  // bar with a rounded data end, square at the baseline
  function barPath(x, y0, y1, w) {
    var r = Math.min(3, w / 2, Math.abs(y1 - y0)), s = y1 <= y0 ? 1 : -1;
    return 'M' + x + ',' + y0 + 'V' + (y1 + s * r) + 'q0,' + (-s * r) + ' ' + r + ',' + (-s * r) + 'H' + (x + w - r) + 'q' + r + ',0 ' + r + ',' + (s * r) + 'V' + y0 + 'Z';
  }
  function multi(labels) { return labels.some(function (l) { return String(l).indexOf('\n') >= 0; }); }

  // Vertical bars. series: [{name, values}] (1–2 grouped, or stacked). hi: indexes to emphasise. ref: {value, label}.
  function bars(o) {
    var f = FMT[o.fmt || 'int'], n = o.labels.length, k = o.stacked ? 1 : o.series.length;
    var Hh = 200, L = 6, R = 6, B = multi(o.labels) ? 32 : 20, all = [0];
    o.labels.forEach(function (_, i) {
      if (o.stacked) all.push(o.series.reduce(function (a, s) { return a + s.values[i]; }, 0));
      else o.series.forEach(function (s) { all.push(s.values[i]); });
    });
    if (o.ref) all.push(o.ref.value);
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    var top = 16, bot = Hh - B - (lo < 0 ? 14 : 2);
    function y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
    var band = (W - L - R) / n, bw = Math.min(o.stacked ? 40 : 34, (band * 0.74 - 2 * (k - 1)) / k);
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Hh });
    o.labels.forEach(function (lab, i) {
      var x0 = L + band * i + (band - bw * k - 2 * (k - 1)) / 2, cx = L + band * (i + 0.5);
      if (o.stacked) {
        var acc = 0;
        o.series.forEach(function (s, j) {
          var v = s.values[i], ya = y(acc), yb = y(acc + v), last = j === o.series.length - 1;
          var node = last ? S('path', { d: barPath(x0, ya - (j ? 2 : 0), yb, bw), fill: COL[j] })
            : S('rect', { x: x0, y: yb, width: bw, height: Math.max(0, ya - yb - (j ? 2 : 0)), fill: COL[j] });
          svg.appendChild(tip(node, lab + ' ' + s.name + ': ' + f(v)));
          acc += v;
        });
        svg.appendChild(T(cx, y(acc) - 4, f(acc), 'c-val'));
      } else {
        o.series.forEach(function (s, j) {
          var v = s.values[i]; if (v === null || v === undefined) return;
          var x = x0 + j * (bw + 2), muted = o.hi && o.hi.indexOf(i) < 0;
          svg.appendChild(tip(S('path', { d: barPath(x, y(0), y(v), bw), fill: muted ? 'var(--c-mute)' : COL[j] }), String(lab).replace('\n', ' ') + (k > 1 ? ' ' + s.name : '') + ': ' + f(v)));
          svg.appendChild(T(x + bw / 2, v >= 0 ? y(v) - 4 : y(v) + 11, f(v), 'c-val' + (k > 1 ? ' c-sm' : '')));
        });
      }
      svg.appendChild(T(cx, Hh - B + 13, lab, 'c-lab'));
    });
    svg.appendChild(S('line', { x1: L, x2: W - R, y1: y(0), y2: y(0), class: 'c-axis' }));
    if (o.ref) {
      svg.appendChild(S('line', { x1: L, x2: W - R, y1: y(o.ref.value), y2: y(o.ref.value), class: 'c-ref' }));
      svg.appendChild(T(L, y(o.ref.value) - 4, o.ref.label, 'c-val', 'start'));
    }
    return figure(o, svg, o.series.map(function (s) { return s.name; }));
  }

  // Line chart, 1–2 series. dashFrom: index after which the line is dashed (forecast).
  function line(o) {
    var f = FMT[o.fmt || 'pct'], n = o.labels.length, Hh = 200, L = 20, R = 20, top = 26, bot = Hh - 46, all = [];
    o.series.forEach(function (s) { all = all.concat(s.values); });
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    function x(i) { return L + i * (W - L - R) / (n - 1); }
    function y(v) { return bot - (v - lo) / (hi - lo || 1) * (bot - top); }
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Hh });
    svg.appendChild(S('line', { x1: L - 8, x2: W - R + 8, y1: bot + 24, y2: bot + 24, class: 'c-axis' }));
    o.series.forEach(function (s, j) {
      var cut = o.dashFrom === undefined ? n - 1 : o.dashFrom;
      function pts(a, b) { var p = []; for (var i = a; i <= b; i++) p.push(x(i) + ',' + y(s.values[i])); return p.join(' '); }
      svg.appendChild(S('polyline', { points: pts(0, cut), fill: 'none', stroke: COL[j], 'stroke-width': 2, 'stroke-linejoin': 'round' }));
      if (cut < n - 1) svg.appendChild(S('polyline', { points: pts(cut, n - 1), fill: 'none', stroke: COL[j], 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
      s.values.forEach(function (v, i) {
        var other = o.series[1 - j], pv = s.values[i - 1], nv = s.values[i + 1];
        var dip = (pv === undefined || v < pv) && (nv === undefined || v < nv);
        var above = other ? v >= other.values[i] : !dip;
        svg.appendChild(tip(S('circle', { cx: x(i), cy: y(v), r: 4, fill: COL[j], stroke: 'var(--panel)', 'stroke-width': 2 }), o.labels[i] + (o.series.length > 1 ? ' ' + s.name : '') + ': ' + f(v)));
        svg.appendChild(T(x(i), above ? y(v) - 9 : y(v) + 17, f(v), 'c-val'));
      });
    });
    o.labels.forEach(function (lab, i) { svg.appendChild(T(x(i), Hh - 8, lab, 'c-lab')); });
    return figure(o, svg, o.series.map(function (s) { return s.name; }));
  }

  // Horizontal bars. rows: [{label, value, hi}]. ref: {value, label}.
  function hbars(o) {
    var f = FMT[o.fmt || 'x'], rowH = 28, top = o.ref ? 24 : 6, LC = 84, R = 44, Hh = top + rowH * o.rows.length + 4;
    var hi = Math.max.apply(null, o.rows.map(function (r) { return r.value; }).concat(o.ref ? [o.ref.value] : []));
    function x(v) { return LC + v / hi * (W - LC - R); }
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Hh });
    o.rows.forEach(function (r, i) {
      var yy = top + rowH * i + 6, w = Math.max(2, x(r.value) - LC), rr = Math.min(3, w);
      svg.appendChild(T(LC - 8, yy + 12, r.label, r.hi ? 'c-val' : 'c-lab', 'end'));
      svg.appendChild(tip(S('path', { d: 'M' + LC + ',' + yy + 'H' + (LC + w - rr) + 'q' + rr + ',0 ' + rr + ',' + rr + 'V' + (yy + 16 - rr) + 'q0,' + rr + ' ' + (-rr) + ',' + rr + 'H' + LC + 'Z', fill: r.hi ? 'var(--s1)' : 'var(--c-mute)' }), r.label + ': ' + f(r.value)));
      svg.appendChild(T(LC + w + 5, yy + 12, f(r.value), 'c-val', 'start'));
    });
    svg.appendChild(S('line', { x1: LC, x2: LC, y1: top, y2: Hh - 2, class: 'c-axis' }));
    if (o.ref) {
      svg.appendChild(S('line', { x1: x(o.ref.value), x2: x(o.ref.value), y1: top - 4, y2: Hh - 2, class: 'c-ref' }));
      svg.appendChild(T(x(o.ref.value), 12, o.ref.label, 'c-val'));
    }
    return figure(o, svg);
  }

  // Range chart (football field). rows: [{label, lo, hi}]. refs: [{value, label, side}].
  function ranges(o) {
    var f = FMT[o.fmt || 'usd'], rowH = 26, top = 26, LC = 96, RC = 92, Hh = top + rowH * o.rows.length + 4;
    var hi = Math.max.apply(null, o.rows.map(function (r) { return r.hi; }));
    function x(v) { return LC + v / hi * (W - LC - RC); }
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Hh });
    o.rows.forEach(function (r, i) {
      var yy = top + rowH * i + 8;
      svg.appendChild(T(LC - 8, yy + 9, r.label, 'c-lab', 'end'));
      svg.appendChild(S('line', { x1: LC, x2: W - RC, y1: yy + 5, y2: yy + 5, class: 'c-grid' }));
      svg.appendChild(tip(S('rect', { x: x(r.lo), y: yy, width: Math.max(3, x(r.hi) - x(r.lo)), height: 10, rx: 4, fill: 'var(--s1)' }), r.label + ': ' + f(r.lo) + ' to ' + f(r.hi)));
      svg.appendChild(T(W - 2, yy + 9, f(r.lo) + '–' + f(r.hi), 'c-val c-sm', 'end'));
    });
    (o.refs || []).forEach(function (r) {
      svg.appendChild(S('line', { x1: x(r.value), x2: x(r.value), y1: top - 4, y2: Hh - 2, class: 'c-ref' }));
      svg.appendChild(T(x(r.value) + (r.side === 'left' ? -3 : 3), 12, r.label, 'c-val c-sm', r.side === 'left' ? 'end' : 'start'));
    });
    return figure(o, svg);
  }

  // Waterfall. steps: [{label, value}] then a final {label, total: true}.
  function waterfall(o) {
    var f = FMT[o.fmt || 'int'], n = o.steps.length, Hh = 200, L = 6, R = 6, B = multi(o.steps.map(function (s) { return s.label; })) ? 32 : 20;
    var run = 0, segs = o.steps.map(function (s) { var a = s.total ? 0 : run, b = s.total ? run : run + s.value; if (!s.total) run = b; return { a: a, b: b, s: s }; });
    var all = [0]; segs.forEach(function (g) { all.push(g.a, g.b); });
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), top = 16, bot = Hh - B - (lo < 0 ? 14 : 2);
    function y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
    var band = (W - L - R) / n, bw = Math.min(44, band * 0.6), svg = S('svg', { viewBox: '0 0 ' + W + ' ' + Hh });
    segs.forEach(function (g, i) {
      var x = L + band * i + (band - bw) / 2, up = g.b >= g.a, v = g.s.total ? g.b : g.s.value;
      svg.appendChild(tip(S('path', { d: barPath(x, y(g.a), y(g.b), bw), fill: g.s.total ? 'var(--s1)' : up ? 'var(--c-mute)' : 'var(--s2)' }), String(g.s.label).replace('\n', ' ') + ': ' + f(v)));
      svg.appendChild(T(x + bw / 2, up ? y(g.b) - 4 : y(g.b) + 11, (g.s.total || v < 0 ? '' : '+') + f(v), 'c-val'));
      if (i < n - 1) svg.appendChild(S('line', { x1: x + bw, x2: x + band, y1: y(g.b), y2: y(g.b), class: 'c-grid' }));
      svg.appendChild(T(L + band * (i + 0.5), Hh - B + 13, g.s.label, 'c-lab'));
    });
    svg.appendChild(S('line', { x1: L, x2: W - R, y1: y(0), y2: y(0), class: 'c-axis' }));
    return figure(o, svg);
  }

  // Equation strip: parts are {v, l} tiles or operator strings.
  function eq(o) {
    var f = H('figure', 'chart'), row = H('div', 'eq');
    f.appendChild(H('h3', null, o.title));
    if (o.sub) f.appendChild(H('div', 'note', o.sub));
    o.parts.forEach(function (p) {
      if (typeof p === 'string') { row.appendChild(H('span', 'op', p)); return; }
      var t = H('div', 'eq-tile' + (p.total ? ' total' : '')); t.appendChild(H('b', null, p.v)); t.appendChild(H('span', null, p.l)); row.appendChild(t);
    });
    f.appendChild(row);
    return f;
  }

  var TYPES = { bars: bars, line: line, hbars: hbars, ranges: ranges, waterfall: waterfall, eq: eq };
  window.Charts = { render: function (o) { return TYPES[o.type](o); } };
})();
