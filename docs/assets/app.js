// The whole site is one page. Pick a name, then five steps in the sidebar. State lives in the URL hash
// (#bryson/see) so back and reload work. Every step shows one thing at a time, chosen from a list beside it.
(function () {
  'use strict';
  var P = Prep, el = P.el, app = document.getElementById('app'), bar = document.getElementById('bar');
  var STEPS = [
    ['learn', 'Understand', 'The ideas, one at a time'],
    ['see', 'See it', 'Charts and the spreadsheet'],
    ['say', 'Say it', 'Your lines, slides, numbers'],
    ['practise', 'Practise', 'Questions and answers'],
    ['lookup', 'Look up', 'Numbers, calculator, glossary']
  ];
  var narrow = window.matchMedia('(max-width: 1000px)');

  function parse() {
    var h = location.hash.replace(/^#/, '').split('/'), w = P.who();
    if (h[0] === 'home') return { who: null };
    if (MEMBERS[h[0]]) return { who: h[0], tab: SECTIONS[h[1]] ? h[1] : 'learn', arg: h[2] || null, sub: h[3] || null };
    if (w && SECTIONS[h[0]]) return { who: w, tab: h[0], arg: h[1] || null, sub: h[2] || null };   // links like #practise/hard/W11
    return { who: h[0] === '' ? w : null, tab: 'learn', arg: null, sub: null };
  }
  function href(who, tab, arg) { return '#' + who + '/' + (tab || 'learn') + (arg ? '/' + arg : ''); }
  function say(tag, cls, text) { return el(tag, { class: cls || null }, P.say(text)); }
  function labelled(label, cls, text) { return el('div', { class: cls }, [el('span', { class: 'lab', text: label })].concat(P.say(text))); }
  function chips(defs, isOn, pick) {
    return el('div', { class: 'chips' }, defs.map(function (d) {
      return el('button', { class: 'chip', 'aria-pressed': String(isOn(d[0])), text: d[1], onclick: function () { pick(d[0]); } });
    }));
  }

  function topbar(s) {
    bar.textContent = '';
    bar.appendChild(el('a', { class: 'brand', href: '#home', text: 'HIMS prep' }));
    bar.appendChild(el('div', { class: 'names' }, s.who ? el('div', { class: 'chips' }, P.ORDER.map(function (w) {
      return el('a', { class: 'chip', href: href(w, s.tab), 'aria-pressed': String(w === s.who), text: P.NAMES[w] });
    })) : null));
    bar.appendChild(el('button', { class: 'quiet', 'aria-label': 'Switch light or dark theme', text: '◐', onclick: function () {
      var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t); P.store.set('theme', t);
    } }));
  }

  function landing() {
    app.appendChild(el('main', { class: 'landing' }, [
      el('div', { class: 'verdict-big', text: 'SELL' }),
      el('h1', { text: 'HIMS is worth $11.72, not $17.55' }),
      say('p', 'lede', PITCH.three[1] + ' ' + PITCH.three[2]),
      el('div', { class: 'pick' }, P.ORDER.map(function (w) {
        return el('a', { href: href(w, 'learn') }, [el('b', { text: P.NAMES[w] }), el('span', { class: 'muted', text: MEMBERS[w].part })]);
      }))
    ]));
  }

  // List on the left, the selected item beside it (under the tapped row on a phone).
  // rows: { id, label() -> nodes, detail() -> node } or { head: 'Group title' }.
  function masterDetail(host, rows, opts) {
    opts = opts || {};
    var list = el('div', { class: 'md-list' }), detail = el('div', { class: 'md-detail' }), wrap = el('div', { class: 'md' }, [list, detail]);
    var items = rows.filter(function (r) { return !r.head; }), current = null;
    function show(row, scroll) {
      if (current) current.node.setAttribute('aria-current', 'false');
      current = row; row.node.setAttribute('aria-current', 'true');
      detail.textContent = ''; detail.appendChild(row.detail());
      if (opts.pager) {
        var i = items.indexOf(row), prev = items[i - 1], next = items[i + 1];
        detail.appendChild(el('div', { class: 'pager' }, [
          prev ? el('button', { class: 'quiet', text: '← Back', onclick: function () { show(prev, true); } }) : el('span'),
          next ? el('button', { class: 'primary', text: 'Next →', onclick: function () { show(next, true); } }) : el('span')
        ]));
      }
      if (narrow.matches) { row.node.after(detail); if (scroll) row.node.scrollIntoView({ block: 'start' }); }
      else { wrap.appendChild(detail); detail.scrollTop = 0; if (scroll) row.node.scrollIntoView({ block: 'nearest' }); }
    }
    rows.forEach(function (row) {
      if (row.head) { list.appendChild(el('div', { class: 'md-head', text: row.head })); return; }
      row.node = el('button', { class: 'md-row', 'aria-current': 'false', onclick: function () { show(row); } }, row.label());
      list.appendChild(row.node);
    });
    if (!items.length) list.appendChild(el('p', { class: 'muted', text: 'Nothing matches.' }));
    host.appendChild(wrap);
    var first = items.filter(function (r) { return r.id === opts.select; })[0] || (narrow.matches ? null : items[0]);
    if (first) show(first);
  }

  var MARK = { got: 'Got it', shaky: 'Shaky', missed: 'Missed' };
  function markDot(id) { var m = P.marks()[id]; return el('i', { class: 'dot ' + (m || ''), title: m ? MARK[m] : 'Not tried yet' }); }
  function qaDetail(c, after) {
    var keys = Object.keys(MARK), btns = keys.map(function (k) {
      return el('button', { class: k, 'aria-pressed': String(P.marks()[c.id] === k), text: MARK[k], onclick: function () {
        var cur = P.marks()[c.id] === k ? null : k; P.setMark(c.id, cur);
        btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(keys[i] === cur)); });
        if (after) after(c, cur);
      } });
    });
    return el('div', {}, [
      el('span', { class: 'lab', text: P.SECTIONS[c.section] + ' · ' + P.LEVELS[c.level] + (c.open ? ' · open item' : '') }),
      el('h2', { text: c.q }),
      say('p', 'lead', c.a),
      c.more ? labelled('If pushed', 'sub', c.more) : null,
      c.ref ? el('p', { class: 'muted', style: 'margin-top:16px' }, ['Check: '].concat([].concat.apply([], P.rich(c.ref).map(function (n) { return typeof n === 'string' ? P.refNodes(n) : [n]; })))) : null,
      el('div', { class: 'marks' }, btns)
    ]);
  }
  function sheetFigure(x) {
    var body = [];
    if (x.top) body.push(el('tr', { class: 'xl-head' }, [el('th', {})].concat(x.top.map(function (t) { return el('td', { text: t }); }))));
    x.rows.forEach(function (r) {
      body.push(el('tr', { class: r.head ? 'xl-head' : null }, [el('th', { text: String(r.n) })].concat(r.cells.map(function (c, i) {
        return el('td', { class: c.hl ? 'xl-hl' : null }, i === 0 && !r.head ? P.say(c.t) : c.t);
      }))));
    });
    return el('figure', { class: 'sheet' }, [
      el('div', { class: 'sheet-tab', text: x.sheet }),
      el('div', { class: 'scroll' }, el('table', { class: 'xl' }, [el('thead', {}, el('tr', {}, [el('th', {})].concat(x.cols.map(function (c) { return el('th', { text: c }); })))), el('tbody', {}, body)]))
    ]);
  }

  var Q = { scope: 'mine', levs: {}, text: '' }, timer = null;
  var SECTIONS = {
    // 1. Understand: overview, the four basics, then one idea per screen
    learn: function (host, s, M) {
      var rows = [{ id: 'overview', label: function () { return [el('span', { text: 'Your part in one minute' })]; }, detail: function () {
        return el('div', {}, [
          el('ol', { class: 'pipeline', 'aria-label': 'The five steps of the analysis' }, PIPELINE.map(function (p) {
            return el('li', { class: p.who === s.who ? 'on' : null }, el('a', { href: href(p.who, 'learn'), text: p.step }));
          })),
          el('h2', { text: M.part }), say('p', 'lead', M.plain), labelled('Why it matters', 'evidence', M.why),
          el('h3', { style: 'margin:32px 0 16px', text: 'How it works' }),
          el('ol', { class: 'steps' }, M.flow.map(function (f) { return el('li', {}, [el('b', {}, P.say(f[0])), el('span', {}, P.say(f[1]))]); }))
        ]);
      } }, { id: 'basics', label: function () { return [el('span', { text: 'The basics in four steps' })]; }, detail: function () {
        return el('div', {}, [el('h2', { text: 'The basics in four steps' }), el('ol', { class: 'steps' }, BASICS.map(function (b) { return el('li', {}, [el('b', { text: b[0] }), el('span', {}, P.say(b[1]))]); }))]);
      } }, { head: 'The ideas behind your part' }];
      IDEAS[s.who].forEach(function (d, i) {
        rows.push({ id: 'idea' + i, label: function () { return [el('span', { text: d.q })]; }, detail: function () {
          return el('div', {}, [el('h2', { text: d.q }), say('p', 'lead', d.a), labelled('Evidence', 'evidence', d.eg), d.ref ? el('p', { class: 'muted', style: 'margin-top:16px', text: 'Lecture ' + d.ref }) : null]);
        } });
      });
      masterDetail(host, rows, { select: s.arg, pager: true });
    },
    // 2. See it: one chart or one spreadsheet excerpt at a time
    see: function (host, s, M) {
      var rows = [{ head: 'Charts' }];
      M.charts.forEach(function (c, i) { rows.push({ id: 'chart' + i, label: function () { return [el('span', { text: c.title })]; }, detail: function () { return Charts.render(c); } }); });
      rows.push({ head: 'From the real spreadsheet' });
      SHEETS[s.who].forEach(function (x, i) {
        rows.push({ id: 'sheet' + i, label: function () { return [el('span', { text: x.title })]; }, detail: function () {
          return el('div', {}, [el('h2', { text: x.title }), say('p', 'body', x.caption), el('div', { style: 'margin-top:24px' }, sheetFigure(x))]);
        } });
      });
      masterDetail(host, rows, { select: s.arg, pager: true });
    },
    // 3. Say it: the cheat sheet
    say: function (host, s, M) {
      var nums = el('div', {});
      var hide = el('button', { class: 'quiet', text: 'Hide to test yourself', 'aria-pressed': 'false', onclick: function () {
        var on = nums.classList.toggle('hide-values'); hide.textContent = on ? 'Show all' : 'Hide to test yourself'; hide.setAttribute('aria-pressed', String(on));
        nums.querySelectorAll('.hv').forEach(function (n) { n.classList.remove('shown'); });
      } });
      M.numbers.forEach(function (n) {
        var v = el('span', { class: 'v hv', text: n[1] });
        nums.appendChild(el('div', { class: 'num-row', onclick: function () { v.classList.toggle('shown'); } }, [el('span', {}, P.say(n[0])), v]));
      });
      host.appendChild(el('div', { class: 'two' }, [
        el('div', {}, [
          el('div', { class: 'card' }, [el('h3', { text: 'Three things to land' }), el('ol', { class: 'steps lines' }, M.say.map(function (t) { return el('li', {}, el('span', {}, P.say(t))); }))]),
          el('div', { class: 'card' }, [el('h3', { text: 'Your slides' }), el('ul', { class: 'slides' }, M.slides.map(function (n) {
            var d = DECK[n - 1], next = DECK[n];
            return el('li', {}, [el('b', { text: 'Slide ' + n + ' · ' + d.title }), el('div', { class: 'muted' }, P.say(d.content)),
              el('div', { class: 'muted', text: !next ? 'Last slide of the pitch.' : next.speaker === s.who ? 'Then you carry on.' : 'Then hand over to ' + P.NAMES[next.speaker] + '.' })]);
          }))])
        ]),
        el('div', { class: 'card' }, [el('div', { class: 'row between', style: 'margin-bottom:8px' }, [el('h3', { style: 'margin:0', text: 'Numbers to know' }), hide]), nums])
      ]));
    },
    // 4. Practise: questions (and the hard ones) with the answer beside the list
    practise: function (host, s, M) {
      if (s.arg === 'hard') Q.scope = 'hard';
      var tools = el('div', { class: 'tools' }), area = el('div', {}), count = el('span', { class: 'muted' });
      function pool() {
        var t = Q.text.trim().toLowerCase(), anyL = Object.keys(Q.levs).some(function (k) { return Q.levs[k]; });
        var list = QA.filter(function (c) {
          var mine = M.sections.indexOf(c.section) >= 0;
          if (Q.scope === 'mine' && !mine) return false;
          if (Q.scope === 'others' && mine) return false;
          if (anyL && !Q.levs[c.level]) return false;
          return !t || (c.q + ' ' + c.a + ' ' + c.more).toLowerCase().indexOf(t) >= 0;
        });
        if (Q.scope === 'mine') { var rank = { core: 0, followup: 1, curveball: 2 }; list.sort(function (a, b) { return rank[a.level] - rank[b.level]; }); }
        return list;
      }
      function draw() {
        clearInterval(timer); tools.textContent = '';
        tools.appendChild(chips([['mine', 'My part'], ['others', 'Everyone else\'s'], ['all', 'All'], ['hard', 'Hardest 20']], function (k) { return Q.scope === k; }, function (k) { Q.scope = k; draw(); }));
        if (Q.scope !== 'hard') {
          var search = el('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search questions', value: Q.text });
          search.addEventListener('input', function () { Q.text = search.value; list(); });
          tools.appendChild(chips([['core', 'Core'], ['followup', 'Follow-up'], ['curveball', 'Curveball']], function (k) { return !!Q.levs[k]; }, function (k) { Q.levs[k] = !Q.levs[k]; draw(); }));
          tools.appendChild(search);
          tools.appendChild(el('button', { class: 'primary', text: 'Drill me', onclick: drill }));
          tools.appendChild(count);
          list();
        } else hard();
      }
      function list() {
        area.textContent = '';
        var items = pool(), rows = [], lastLevel = null;
        count.textContent = items.length + ' questions';
        items.forEach(function (c) {
          if (Q.scope === 'mine' && c.level !== lastLevel) { lastLevel = c.level; rows.push({ head: { core: 'Expect these', followup: 'If they dig', curveball: 'Curveballs' }[c.level] }); }
          var row = { id: c.id, label: function () { return [markDot(c.id), el('span', { text: c.q })]; },
            detail: function () { return qaDetail(c, function () { row.node.querySelector('.dot').replaceWith(markDot(c.id)); }); } };
          rows.push(row);
        });
        masterDetail(area, rows, { select: s.sub || s.arg });
      }
      function hard() {
        area.textContent = '';
        if (!window.WEAKPOINTS) { area.appendChild(el('p', { class: 'muted', text: 'Not included in this copy.' })); return; }
        var done = P.store.get('openDone', {}), rows = [], group = null;
        WEAKPOINTS.forEach(function (w) {
          if (w.group !== group) { group = w.group; rows.push({ head: group }); }
          rows.push({ id: w.id, label: function () { return [w.open ? el('span', { class: 'flag open', text: 'Open' }) : null, el('span', { text: w.title })]; }, detail: function () {
            return el('div', {}, [
              el('span', { class: 'lab', text: w.id + ' · draft defence, not yet agreed by the team' }), el('h2', { text: w.title }),
              say('p', 'lead', w.defence), labelled('The fact behind the question', 'sub', w.fact), w.pushed ? labelled('If pushed', 'sub', w.pushed) : null,
              w.numbers ? el('div', { style: 'margin-top:16px' }, w.numbers.map(function (n) { return el('span', { class: 'pill', text: n }); })) : null,
              w.openNote ? el('div', { class: 'open-box', text: w.openNote }) : null
            ]);
          } });
        });
        rows.push({ head: 'Still to settle' });
        rows.push({ id: 'open', label: function () { return [el('span', { text: 'Open items for the team (' + OPEN_ITEMS.length + ')' })]; }, detail: function () {
          return el('div', {}, [el('h2', { text: 'Only the team can settle these' })].concat(OPEN_ITEMS.map(function (o) {
            var cb = el('input', { type: 'checkbox' }); cb.checked = !!done[o.id];
            cb.addEventListener('change', function () { done[o.id] = cb.checked; P.store.set('openDone', done); });
            return el('label', { class: 'check' }, [cb, el('span', { text: o.text })]);
          })));
        } });
        masterDetail(area, rows, { select: s.sub });
      }
      // drill: random card from the current list, 30 seconds, reveal, mark; weak cards come back sooner
      function drill() {
        clearInterval(timer); area.textContent = '';
        var items = pool(), last = null, stage = el('div', { class: 'stage' });
        area.appendChild(stage);
        function pickCard() {
          var m = P.marks(), c = items.length > 1 ? items.filter(function (x) { return x.id !== last; }) : items, W = { missed: 6, shaky: 4, got: 1 }, total = 0;
          var ws = c.map(function (x) { var w = W[m[x.id]] || 3; total += w; return w; }), r = Math.random() * total;
          for (var i = 0; i < c.length; i++) { r -= ws[i]; if (r <= 0) return c[i]; }
          return c[c.length - 1];
        }
        function next() {
          clearInterval(timer); stage.textContent = '';
          if (!items.length) { stage.appendChild(el('p', { class: 'muted', text: 'No questions in this set.' })); return; }
          var c = pickCard(), left = 30, clock = el('span', { class: 'clock', text: '0:30' }), ans = el('div', {});
          last = c.id;
          var reveal = el('button', { class: 'primary', text: 'Show answer', onclick: function () {
            clearInterval(timer); reveal.remove(); q.remove();
            ans.appendChild(qaDetail(c, function () { next(); }));
            ans.appendChild(el('button', { class: 'quiet', style: 'margin-top:8px', text: 'Skip', onclick: next }));
          } });
          var q = el('p', { class: 'bigq', text: c.q });
          stage.appendChild(el('div', { class: 'row between' }, [clock, el('button', { class: 'quiet', text: 'Back to the list', onclick: draw })]));
          stage.appendChild(q); stage.appendChild(reveal); stage.appendChild(ans);
          timer = setInterval(function () { left--; clock.textContent = P.fmtClock(left); clock.className = 'clock' + (left <= 5 ? ' low' : ''); if (left <= 0) clearInterval(timer); }, 1000);
        }
        next();
      }
      host.appendChild(tools); host.appendChild(area);
      draw();
    },
    // 5. Look up: all numbers, the what-if calculator, the glossary
    lookup: function (host, s) {
      var which = LOOKUP[s.arg] ? s.arg : 'numbers', area = el('div', {});
      host.appendChild(el('div', { class: 'tools' }, chips([['numbers', 'All numbers'], ['whatif', 'What-if calculator'], ['glossary', 'Glossary']], function (k) { return k === which; }, function (k) { location.hash = href(s.who, 'lookup', k); })));
      host.appendChild(area);
      LOOKUP[which](area);
    }
  };

  var LOOKUP = {
    numbers: function (host) {
      var sheet = el('div', { class: 'cols' });
      var flash = el('button', { text: 'Hide numbers to test yourself', 'aria-pressed': 'false', onclick: function () {
        var on = sheet.classList.toggle('hide-values'); flash.setAttribute('aria-pressed', String(on)); flash.textContent = on ? 'Show all numbers' : 'Hide numbers to test yourself';
        sheet.querySelectorAll('.hv.shown').forEach(function (n) { n.classList.remove('shown'); });
      } });
      host.appendChild(el('div', { class: 'row', style: 'margin-bottom:16px' }, [flash, el('button', { class: 'quiet', text: 'Print', onclick: function () { window.print(); } }), el('span', { class: 'muted', text: 'US$ millions unless stated' })]));
      function hv(text) { var n = el('td', { class: 'hv', text: text }); n.addEventListener('click', function () { n.classList.toggle('shown'); }); return n; }
      NUMBERS.forEach(function (g) {
        var t;
        if (g.kv) t = el('table', { class: 'kv' }, el('tbody', {}, g.kv.map(function (r) { return el('tr', {}, [el('td', {}, P.say(r[0])), hv(r[1])]); })));
        else {
          var n = g.cols.length;
          t = el('table', {}, [el('thead', {}, el('tr', {}, g.cols.map(function (c) { return el('th', { scope: 'col', text: c }); }))),
            el('tbody', {}, g.rows.map(function (r) { return el('tr', { class: r[n] || null }, r.slice(0, n).map(function (c, i) { return i ? hv(c) : el('td', {}, P.say(c)); })); }))]);
        }
        sheet.appendChild(el('section', { class: g.cols && g.cols.length > 5 ? 'wide' : null }, [el('h3', { text: g.title }), el('div', { class: 'scroll' }, t), g.note ? el('p', { class: 'muted', style: 'margin:8px 0 0', text: g.note }) : null]));
      });
      host.appendChild(sheet);
    },
    whatif: function (host) {
      var S = [
        ['beta', 'Beta', 0.5, 3.5, 0.01, 2.5, 1, '', 2], ['mrp', 'Market risk premium', 3, 7, 0.01, 4.41, 0.01, '%', 2],
        ['rf', 'Risk-free rate', 2, 7, 0.05, 5.1, 0.01, '%', 2], ['g', 'Terminal growth', 0, 4, 0.1, 2.5, 0.01, '%', 1],
        ['exitMult', 'Exit multiple', 4, 25, 0.01, 16.09, 1, '×', 2, 16.091402], ['tvWeightGordon', 'Weight on Gordon growth', 0, 100, 1, 50, 0.01, '%', 0],
        ['sgaOverride', 'Marketing % of revenue from 2028', 28, 45, 0.1, 39.2, 0.01, '%', 1, null], ['effGain', 'Efficiency gain per year', 0, 3, 0.1, 1, 0.01, ' pts', 1],
        ['targetDEbitda', 'Debt ÷ EBITDA target in 2030', 0, 7.6, 0.1, 1, 1, '×', 1], ['growthMult', 'Growth multiplier (0.7 = 30% lower)', 0.5, 1.5, 0.05, 1, 1, '×', 2]
      ];
      var state = { c: 'base' }, inputs = {}, sliders = el('div', { class: 'sliders' });
      S.forEach(function (d) {
        var out = el('output', {}), inp = el('input', { type: 'range', min: d[2], max: d[3], step: d[4], value: d[5], id: 's-' + d[0] });
        inp.addEventListener('input', calc); inputs[d[0]] = { inp: inp, out: out };
        sliders.appendChild(el('div', { class: 'slider' }, [el('label', { for: 's-' + d[0] }, [el('span', {}, P.say(d[1])), out]), inp]));
      });
      var caseHost = el('div', {});
      function drawCases() { caseHost.textContent = ''; caseHost.appendChild(chips([['base', 'Base case'], ['bull', 'Bull case'], ['bear', 'Bear case']], function (k) { return state.c === k; }, function (k) { state.c = k; drawCases(); calc(); })); }
      var cash = el('input', { type: 'checkbox' }); cash.checked = true; cash.addEventListener('change', calc);
      var price = el('div', { class: 'price' }), vs = el('div', { class: 'muted' }), verdict = el('div', { class: 'verdict' }), coeLine = el('div', { class: 'muted num' });
      var rowsT = el('table', {}), bridgeT = el('table', { class: 'kv' }), tests = Model.selfTest(), ok = tests.every(function (t) { return t.pass; });
      var reset = el('button', { text: 'Reset', onclick: function () { S.forEach(function (d) { inputs[d[0]].inp.value = d[5]; }); cash.checked = true; state.c = 'base'; drawCases(); calc(); } });
      function f1(x) { return (x < 0 ? '−' : '') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
      function money(x) { return (x < 0 ? '−$' : '$') + Math.abs(x).toFixed(2); }
      function fill(t, cols, rows) {
        t.textContent = '';
        if (cols) t.appendChild(el('thead', {}, el('tr', {}, cols.map(function (c) { return el('th', { scope: 'col', text: c }); }))));
        t.appendChild(el('tbody', {}, rows.map(function (r) { return el('tr', { class: r.strong ? 'strong' : null }, r.cells.map(function (c, i) { return el('td', {}, i ? c : P.say(c)); })); })));
      }
      function calc() {
        var o = { case: state.c, addCash: cash.checked };
        S.forEach(function (d) {
          var v = parseFloat(inputs[d[0]].inp.value), atDefault = Math.abs(v - d[5]) < 1e-9;
          inputs[d[0]].out.textContent = v.toFixed(d[8]) + d[7];
          o[d[0]] = (atDefault && d.length > 9) ? d[9] : v * d[6];     // exact workbook value when the slider is untouched
        });
        var coe = o.rf + o.beta * o.mrp;
        coeLine.textContent = 'Cost of equity ' + (o.rf * 100).toFixed(2) + '% + ' + o.beta.toFixed(2) + ' × ' + (o.mrp * 100).toFixed(2) + '% = ' + (coe * 100).toFixed(2) + '%';
        if (coe - o.g < 0.01) { price.textContent = 'n/a'; vs.textContent = ''; verdict.className = 'verdict hold'; verdict.textContent = 'Cost of equity must be at least one point above terminal growth.'; rowsT.textContent = ''; bridgeT.textContent = ''; return; }
        var d = Model.run(o), mp = Model.MARKET_PRICE, diff = d.price / mp - 1;
        price.textContent = money(d.price);
        vs.textContent = (diff >= 0 ? '+' : '−') + Math.abs(diff * 100).toFixed(1) + '% against the $' + mp.toFixed(2) + ' market price';
        if (diff < -0.05) { verdict.className = 'verdict sell'; verdict.textContent = 'Still a SELL'; }
        else if (diff <= 0.05) { verdict.className = 'verdict hold'; verdict.textContent = 'HOLD territory: this would flip our call'; }
        else { verdict.className = 'verdict buy'; verdict.textContent = 'BUY territory: this would flip our call'; }
        var R = d.rows, row = function (label, key, strong) { return { strong: strong, cells: [label].concat(R.map(function (r) { return f1(r[key]); })) }; };
        fill(rowsT, [''].concat(R.map(function (r) { return r.year + 'E'; })), [
          row('Revenue', 'rev'), { cells: ['Marketing %'].concat(R.map(function (r) { return (r.sga * 100).toFixed(1) + '%'; })) },
          row('EBITDA', 'ebitda'), row('Unlevered FCF', 'ufcf'), row('Net borrowing', 'netBorrow'), row('FCFE', 'fcfe', true)]);
        fill(bridgeT, null, [
          { cells: ['PV of FCFE 2026–2030', f1(d.pvFcfe)] }, { cells: ['PV of terminal value', f1(d.pvTv)] },
          { cells: ['Cash and investments', o.addCash ? f1(Model.CASH) : '0.0'] }, { cells: ['Equity value', f1(d.equity)], strong: true }]);
      }
      host.appendChild(el('div', { class: 'two' }, [
        el('div', { class: 'card' }, [el('div', { class: 'row between', style: 'margin-bottom:16px' }, [caseHost, reset]), sliders, el('label', { class: 'check' }, [cash, el('span', { text: 'Add $712.2M of cash and investments' })])]),
        el('div', {}, [
          el('div', { class: 'card', 'aria-live': 'polite' }, [verdict, price, vs, el('div', { style: 'margin-top:12px' }, coeLine)]),
          el('div', { class: 'card' }, [el('div', { class: 'scroll' }, bridgeT), el('div', { class: 'scroll', style: 'margin-top:16px' }, rowsT),
            el('p', { id: 'testSummary', class: 'muted ' + (ok ? 'test-pass' : 'test-fail'), style: 'margin:16px 0 0', text: ok ? 'Model check: matches all ' + tests.length + ' workbook prices.' : 'MODEL CHECK FAILED: do not use this calculator.' })])
        ])
      ]));
      drawCases(); calc();
    },
    glossary: function (host) {
      var list = el('div', { class: 'gloss' }), search = el('input', { type: 'search', placeholder: 'Search terms', 'aria-label': 'Search terms' });
      function draw() {
        var t = search.value.trim().toLowerCase(); list.textContent = '';
        GLOSSARY.filter(function (x) { return !t || [].concat.apply([], x).join(' ').toLowerCase().indexOf(t) >= 0; }).forEach(function (x) {
          list.appendChild(el('div', {}, [el('h3', { text: x[0] }), el('p', { text: x[1] }), el('p', { class: 'muted', text: 'Here: ' + x[2] })]));
        });
      }
      search.addEventListener('input', draw);
      host.appendChild(el('div', { class: 'row', style: 'margin-bottom:24px' }, search));
      host.appendChild(list); draw();
    }
  };

  function render() {
    var s = parse();
    clearInterval(timer);
    if (P.hideTip) P.hideTip();
    app.textContent = '';
    topbar(s);
    if (!s.who) { document.title = 'HIMS pitch prep'; landing(); window.scrollTo(0, 0); return; }
    P.setWho(s.who);
    var M = MEMBERS[s.who];
    document.title = 'HIMS pitch prep — ' + M.name;
    var side = el('nav', { class: 'side', 'aria-label': 'Steps' }, STEPS.map(function (t, i) {
      return el('a', { href: href(s.who, t[0]), class: t[0] === s.tab ? 'on' : null, 'aria-current': t[0] === s.tab ? 'page' : null },
        [el('span', { class: 'n', text: String(i + 1) }), el('b', { text: t[1] }), el('span', { class: 'hint', text: t[2] })]);
    }));
    var content = el('main', { class: 'content' });
    app.appendChild(el('div', { class: 'shell' }, [side, content]));
    SECTIONS[s.tab](content, s, M);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', render);
  render();
})();
