// The whole site is one page: pick a name, then everything for that person is in the sidebar sections.
// State lives in the URL hash (#bryson/charts) so the back button and reload work.
(function () {
  'use strict';
  var P = Prep, el = P.el, app = document.getElementById('app'), bar = document.getElementById('bar');
  var GROUPS = [
    ['My part', [['start', 'Start here'], ['ideas', 'The ideas'], ['charts', 'Charts'], ['sheets', 'Spreadsheet']]],
    ['Practice', [['questions', 'Questions'], ['hard', 'Hard questions']]],
    ['Look up', [['numbers', 'All numbers'], ['whatif', 'What-if'], ['glossary', 'Glossary']]]
  ];
  var NO_RAIL = { numbers: 1, whatif: 1, glossary: 1 };
  var narrow = window.matchMedia('(max-width: 900px)');

  function parse() {
    var h = location.hash.replace(/^#/, '').split('/');
    if (h[0] === 'home') return { who: null };
    if (MEMBERS[h[0]]) return { who: h[0], tab: SECTIONS[h[1]] ? h[1] : 'start', arg: h[2] || null };
    var w = P.who();                                   // links like #hard/W11 keep the current person
    if (w && SECTIONS[h[0]]) return { who: w, tab: h[0], arg: h[1] || null };
    return { who: h[0] === '' ? w : null, tab: 'start', arg: null };
  }
  function href(who, tab, arg) { return '#' + who + '/' + (tab || 'start') + (arg ? '/' + arg : ''); }
  function h2(host, t) { host.appendChild(el('h2', { text: t })); }
  function sayP(cls, label, text) { return el('p', { class: cls || null }, (label ? [el('span', { class: 'lab', text: label })] : []).concat(P.say(text))); }
  function refP(text) {
    return el('p', { class: 'ref' }, [el('span', { class: 'lab', text: 'Ref' })].concat(
      [].concat.apply([], P.rich(text).map(function (n) { return typeof n === 'string' ? P.refNodes(n) : [n]; }))));
  }

  // ---------- top bar ----------
  function topbar(s) {
    bar.textContent = '';
    bar.appendChild(el('a', { class: 'brand', href: '#home', text: 'HIMS prep' }));
    bar.appendChild(el('div', { class: 'names' }, P.ORDER.map(function (w) {
      return el('a', { class: 'chip', href: href(w, s.who ? s.tab : 'start'), 'aria-pressed': String(w === s.who), text: P.NAMES[w] });
    })));
    bar.appendChild(el('button', { class: 'ghost', 'aria-label': 'Switch light or dark theme', text: '◐', onclick: function () {
      var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t); P.store.set('theme', t);
    } }));
  }

  // ---------- landing ----------
  function landing() {
    var wrap = el('main', { class: 'landing' });
    wrap.appendChild(el('h1', { text: 'HIMS: SELL at $11.72' }));
    wrap.appendChild(el('p', { class: 'lede', text: 'Pick your name. Everything you need is on one page.' }));
    wrap.appendChild(el('div', { class: 'pick' }, P.ORDER.map(function (w) {
      return el('a', { class: 'panel', href: href(w, 'start') }, [el('b', { text: P.NAMES[w] }), el('span', { class: 'note', text: MEMBERS[w].part })]);
    })));
    var two = el('div', { class: 'split' });
    two.appendChild(el('div', {}, [el('h2', { text: 'The pitch in three sentences' }), el('div', { class: 'panel' }, el('ol', { class: 'steps' }, PITCH.three.map(function (t) { return el('li', {}, P.say(t)); })))]));
    two.appendChild(el('div', {}, [el('h2', { text: 'Six numbers' }), el('div', { class: 'grid tight' }, HEADLINE.map(function (h) {
      return el('div', { class: 'stat' }, [el('div', { class: 'v', text: h[1] }), el('div', { class: 'l' }, P.say(h[0]))]);
    }))]));
    wrap.appendChild(two);
    app.appendChild(wrap);
  }

  // ---------- right rail: always-visible cheat sheet for this person ----------
  function rail(w) {
    var M = MEMBERS[w], r = el('aside', { class: 'rail', 'aria-label': 'Your cheat sheet' });
    r.appendChild(el('h3', { text: 'Say this' }));
    r.appendChild(el('ul', { class: 'plain' }, M.say.map(function (t) { return el('li', {}, P.say(t)); })));
    r.appendChild(el('h3', { text: 'Your slides' }));
    r.appendChild(el('ul', { class: 'plain slides' }, M.slides.map(function (n) {
      var d = DECK[n - 1], next = DECK[n];
      return el('li', {}, [el('b', { text: n + '. ' + d.title }), el('span', { class: 'note', text: ' ' + (!next ? 'last slide' : next.speaker === w ? 'then you continue' : 'then ' + P.NAMES[next.speaker]) })]);
    })));
    var nums = el('div', { class: 'nums' });
    var hide = el('button', { class: 'small ghost', text: 'Hide', 'aria-pressed': 'false', onclick: function () {
      var on = nums.classList.toggle('hide-values'); hide.textContent = on ? 'Show' : 'Hide'; hide.setAttribute('aria-pressed', String(on));
      nums.querySelectorAll('.hv').forEach(function (n) { n.classList.remove('shown'); });
    } });
    r.appendChild(el('div', { class: 'row', style: 'justify-content:space-between' }, [el('h3', { text: 'Numbers to know' }), hide]));
    M.numbers.forEach(function (n) {
      var v = el('span', { class: 'v hv', text: n[1] });
      nums.appendChild(el('div', { class: 'num-row', onclick: function () { v.classList.toggle('shown'); } }, [el('span', {}, P.say(n[0])), v]));
    });
    r.appendChild(nums);
    return r;
  }

  // ---------- master / detail: list on the left, the selected item beside it (below it on a phone) ----------
  function masterDetail(host, rows, opts) {
    var list = el('div', { class: 'md-list' }), detail = el('div', { class: 'md-detail' }), wrap = el('div', { class: 'md' }, [list, detail]);
    var current = null;
    function show(row) {
      if (current) current.node.setAttribute('aria-current', 'false');
      current = row; row.node.setAttribute('aria-current', 'true');
      detail.textContent = ''; detail.appendChild(row.detail());
      if (narrow.matches) row.node.after(detail); else wrap.appendChild(detail);
    }
    rows.forEach(function (row) {
      row.node = el('button', { class: 'md-row', 'aria-current': 'false', onclick: function () { show(row); } }, row.label());
      list.appendChild(row.node);
    });
    host.appendChild(wrap);
    if (!rows.length) list.appendChild(el('p', { class: 'note', text: 'Nothing matches.' }));
    var first = rows.filter(function (r) { return r.id === opts.select; })[0] || (narrow.matches ? null : rows[0]);
    if (first) show(first); else if (opts.empty) detail.appendChild(opts.empty());
    return { show: show, detail: detail, wrap: wrap, rows: rows };
  }

  var MARK = { got: 'Got it', shaky: 'Shaky', missed: 'Missed' };
  function markDot(id) { var m = P.marks()[id]; return el('i', { class: 'dot ' + (m || ''), title: m ? MARK[m] : 'Not tried yet' }); }
  function qaDetail(c, after) {
    var btns = Object.keys(MARK).map(function (k) {
      return el('button', { class: 'small ' + k, 'aria-pressed': String(P.marks()[c.id] === k), text: MARK[k], onclick: function () {
        var cur = P.marks()[c.id] === k ? null : k; P.setMark(c.id, cur);
        btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(Object.keys(MARK)[i] === cur)); });
        if (after) after(c, cur);
      } });
    });
    return el('div', {}, [
      el('div', {}, [el('span', { class: 'tag', text: c.id }), el('span', { class: 'tag', text: P.SECTIONS[c.section] }), el('span', { class: 'tag ' + c.level, text: P.LEVELS[c.level] }), c.open ? el('span', { class: 'tag open', text: 'Open item' }) : null]),
      el('h3', { class: 'dq', text: c.q }),
      sayP('say', 'Say', c.a), c.more ? sayP('more', 'If pushed', c.more) : null, c.ref ? refP(c.ref) : null,
      el('div', { class: 'marks' }, btns)
    ]);
  }

  // ---------- sections ----------
  var Q = { scope: 'mine', levs: {}, text: '' };
  var SECTIONS = {
    start: function (host, s, M) {
      host.appendChild(el('h1', { text: M.name + ': ' + M.part }));
      host.appendChild(el('ol', { class: 'flow pipeline', 'aria-label': 'The five steps of the analysis' }, PIPELINE.map(function (p, i) {
        return el('li', { class: p.who === s.who ? 'on' : null }, el('a', { href: href(p.who, 'start') }, [
          el('span', { class: 'n', text: String(i + 1) }), el('b', { text: p.step }), el('span', { text: p.sub }), el('span', { class: 'who-name', text: P.NAMES[p.who] })]));
      })));
      host.appendChild(el('div', { class: 'panel' }, [el('p', { class: 'big' }, P.say(M.plain)), sayP(null, 'Why it matters', M.why)]));
      h2(host, 'The basics in four steps');
      host.appendChild(el('ol', { class: 'flow' }, BASICS.map(function (b, i) {
        return el('li', {}, el('div', {}, [el('span', { class: 'n', text: String(i + 1) }), el('b', { text: b[0] }), el('span', {}, P.say(b[1]))]));
      })));
      h2(host, 'How your part works');
      host.appendChild(el('ol', { class: 'flow' }, M.flow.map(function (f, i) {
        return el('li', {}, el('div', {}, [el('span', { class: 'n', text: String(i + 1) }), el('b', {}, P.say(f[0])), el('span', {}, P.say(f[1]))]));
      })));
      host.appendChild(el('p', {}, el('a', { class: 'next', href: href(s.who, 'ideas'), text: 'Next: the ideas behind your part →' })));
    },
    ideas: function (host, s) {
      host.appendChild(el('h1', { text: 'The ideas behind your part' }));
      host.appendChild(el('div', { class: 'ideas' }, IDEAS[s.who].map(function (d) {
        return el('div', { class: 'idea' }, [el('h3', { text: d.q }), el('p', {}, P.say(d.a)), sayP('eg', 'Evidence', d.eg), d.ref ? el('p', { class: 'note', text: 'Lecture: ' + d.ref }) : null]);
      })));
    },
    charts: function (host, s, M) {
      host.appendChild(el('h1', { text: 'Your part in pictures' }));
      host.appendChild(el('div', { class: 'charts' }, M.charts.map(function (c) { return Charts.render(c); })));
    },
    sheets: function (host, s) {
      host.appendChild(el('h1', { text: 'Inside the spreadsheet' }));
      var grid = el('div', { class: 'sheets' });
      SHEETS[s.who].forEach(function (x) {
        var body = [];
        if (x.top) body.push(el('tr', { class: 'xl-head' }, [el('th', {})].concat(x.top.map(function (t) { return el('td', { text: t }); }))));
        x.rows.forEach(function (r) {
          body.push(el('tr', { class: r.head ? 'xl-head' : null }, [el('th', { text: String(r.n) })].concat(r.cells.map(function (c, i) {
            return el('td', { class: c.hl ? 'xl-hl' : null }, i === 0 && !r.head ? P.say(c.t) : c.t);
          }))));
        });
        grid.appendChild(el('figure', { class: 'sheet' }, [
          el('div', { class: 'sheet-tab', text: x.sheet }),
          el('div', { class: 'scroll' }, el('table', { class: 'xl' }, [el('thead', {}, el('tr', {}, [el('th', {})].concat(x.cols.map(function (c) { return el('th', { text: c }); })))), el('tbody', {}, body)])),
          el('figcaption', {}, P.say(x.caption))
        ]));
      });
      host.appendChild(grid);
    },
    questions: function (host, s, M) {
      host.appendChild(el('h1', { text: 'Questions' }));
      var tools = el('div', { class: 'tools' }), area = el('div', {});
      function pool() {
        var t = Q.text.trim().toLowerCase(), anyL = Object.keys(Q.levs).some(function (k) { return Q.levs[k]; });
        var list = QA.filter(function (c) {
          var mine = M.sections.indexOf(c.section) >= 0;
          if (Q.scope === 'mine' && !mine) return false;
          if (Q.scope === 'others' && mine) return false;
          if (anyL && !Q.levs[c.level]) return false;
          return !t || (c.q + ' ' + c.a + ' ' + c.more + ' ' + c.id).toLowerCase().indexOf(t) >= 0;
        });
        if (Q.scope === 'mine') { var rank = { curveball: 0, core: 1, followup: 2 }; list.sort(function (a, b) { return rank[a.level] - rank[b.level]; }); }
        return list;
      }
      function chips(defs, isOn, pick) {
        return el('div', { class: 'chips' }, defs.map(function (d) {
          return el('button', { class: 'chip', 'aria-pressed': String(isOn(d[0])), text: d[1], onclick: function () { pick(d[0]); draw(); } });
        }));
      }
      var count = el('span', { class: 'note' });
      function draw() {
        tools.textContent = ''; area.textContent = '';
        var search = el('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search questions', value: Q.text });
        search.addEventListener('input', function () { Q.text = search.value; list(); });
        tools.appendChild(chips([['mine', 'My part'], ['others', 'Everyone else\'s'], ['all', 'All']], function (k) { return Q.scope === k; }, function (k) { Q.scope = k; }));
        tools.appendChild(chips([['core', 'Core'], ['followup', 'Follow-up'], ['curveball', 'Curveball']], function (k) { return !!Q.levs[k]; }, function (k) { Q.levs[k] = !Q.levs[k]; }));
        tools.appendChild(el('div', { class: 'row' }, [search, el('button', { class: 'primary', text: 'Drill me', onclick: drill }), count]));
        list();
      }
      function list() {
        area.textContent = '';
        var items = pool();
        count.textContent = items.length + ' of ' + QA.length;
        masterDetail(area, items.map(function (c) {
          var row = { id: c.id, label: function () { return [markDot(c.id), el('span', { class: 'tag ' + c.level, text: P.LEVELS[c.level] }), el('span', { text: c.q })]; },
            detail: function () { return qaDetail(c, function () { var d = row.node.querySelector('.dot'); d.replaceWith(markDot(c.id)); }); } };
          return row;
        }), { select: s.arg });
      }
      // drill: random card from the current list, 30 seconds, reveal, mark; weak cards come back sooner
      var timer = null;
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
          if (!items.length) { stage.appendChild(el('p', { class: 'note', text: 'No questions in this set.' })); return; }
          var c = pickCard(), left = 30, clock = el('span', { class: 'clock', text: '0:30' }), ans = el('div', {});
          last = c.id;
          var reveal = el('button', { class: 'primary', text: 'Show answer', onclick: function () {
            clearInterval(timer); reveal.remove();
            ans.appendChild(qaDetail(c, function () { next(); }));
            ans.appendChild(el('button', { class: 'ghost', text: 'Skip', onclick: next }));
          } });
          stage.appendChild(el('div', { class: 'row', style: 'justify-content:space-between' }, [clock, el('button', { class: 'small', text: 'Back to list', onclick: function () { clearInterval(timer); list(); } })]));
          stage.appendChild(el('p', { class: 'bigq', text: c.q }));
          stage.appendChild(reveal); stage.appendChild(ans);
          timer = setInterval(function () { left--; clock.textContent = P.fmtClock(left); clock.className = 'clock' + (left <= 5 ? ' low' : ''); if (left <= 0) clearInterval(timer); }, 1000);
        }
        next();
      }
      host.appendChild(tools); host.appendChild(area);
      draw();
    },
    hard: function (host, s) {
      host.appendChild(el('h1', { text: 'Hard questions' }));
      host.appendChild(el('p', { class: 'lede', text: 'Everyone gives the same answer. These are draft defences the team has not yet agreed.' }));
      if (!window.WEAKPOINTS) { host.appendChild(el('p', { class: 'note', text: 'Not included in this copy.' })); return; }
      var done = P.store.get('openDone', {});
      var rows = [{ id: 'open', label: function () { return [el('span', { class: 'tag open', text: 'Open' }), el('span', { text: 'Things only the team can settle (' + OPEN_ITEMS.length + ')' })]; },
        detail: function () {
          return el('div', {}, [el('h3', { class: 'dq', text: 'Open items' })].concat(OPEN_ITEMS.map(function (o) {
            var cb = el('input', { type: 'checkbox' }); cb.checked = !!done[o.id];
            cb.addEventListener('change', function () { done[o.id] = cb.checked; P.store.set('openDone', done); });
            return el('label', { class: 'check top' }, [cb, el('span', {}, [o.text + ' '].concat(o.links.map(function (l) { return el('a', { class: 'tag', href: '#hard/' + l, text: l }); })))]);
          })));
        } }];
      WEAKPOINTS.forEach(function (w) {
        rows.push({ id: w.id, label: function () { return [el('span', { class: 'tag', text: w.id }), w.open ? el('span', { class: 'tag open', text: 'Open' }) : null, el('span', { text: w.title })]; },
          detail: function () {
            return el('div', {}, [
              el('div', {}, [el('span', { class: 'tag', text: w.id }), el('span', { class: 'tag', text: w.group }), el('span', { class: 'tag', text: P.SECTIONS[w.section] })]),
              el('h3', { class: 'dq', text: w.title }),
              sayP('more', 'The fact', w.fact), sayP('say', 'Say', w.defence), w.pushed ? sayP('more', 'If pushed', w.pushed) : null,
              w.numbers ? el('p', { class: 'num' }, [el('span', { class: 'lab', text: 'Numbers' })].concat(w.numbers.map(function (n) { return el('span', { class: 'tag', text: n }); }))) : null,
              w.openNote ? el('div', { class: 'placeholder' }, [el('b', { text: 'Open' }), el('div', { text: w.openNote })]) : null
            ]);
          } });
      });
      masterDetail(host, rows, { select: s.arg });
    },
    numbers: function (host) {
      var sheet = el('div', { class: 'cols' });
      var flash = el('button', { text: 'Hide numbers (test yourself)', 'aria-pressed': 'false', onclick: function () {
        var on = sheet.classList.toggle('hide-values'); flash.setAttribute('aria-pressed', String(on)); flash.textContent = on ? 'Show all numbers' : 'Hide numbers (test yourself)';
        sheet.querySelectorAll('.hv.shown').forEach(function (n) { n.classList.remove('shown'); });
      } });
      host.appendChild(el('div', { class: 'row', style: 'justify-content:space-between' }, [el('h1', { text: 'All numbers' }), el('div', { class: 'row noprint' }, [flash, el('button', { class: 'small', text: 'Print', onclick: function () { window.print(); } })])]));
      host.appendChild(el('p', { class: 'note', text: 'US$ millions unless stated.' }));
      function hv(text) { var n = el('td', { class: 'hv', text: text }); n.addEventListener('click', function () { n.classList.toggle('shown'); }); return n; }
      NUMBERS.forEach(function (g) {
        var t;
        if (g.kv) t = el('table', { class: 'kv' }, el('tbody', {}, g.kv.map(function (r) { return el('tr', {}, [el('td', { class: 'wrap' }, P.say(r[0])), hv(r[1])]); })));
        else {
          var n = g.cols.length;
          t = el('table', {}, [el('thead', {}, el('tr', {}, g.cols.map(function (c) { return el('th', { scope: 'col', text: c }); }))),
            el('tbody', {}, g.rows.map(function (r) { return el('tr', { class: r[n] || null }, r.slice(0, n).map(function (c, i) { return i ? hv(c) : el('td', {}, P.say(c)); })); }))]);
        }
        sheet.appendChild(el('section', { class: g.cols && g.cols.length > 5 ? 'wide' : null }, [el('h2', { text: g.title }), el('div', { class: 'scroll' }, t), g.note ? el('p', { class: 'note', text: g.note }) : null]));
      });
      host.appendChild(sheet);
    },
    whatif: function (host) {
      host.appendChild(el('h1', { text: 'What-if calculator' }));
      host.appendChild(el('p', { class: 'lede', text: 'Move one input and see what happens to the price.' }));
      var S = [
        ['beta', 'Beta', 0.5, 3.5, 0.01, 2.5, 1, '', 2], ['mrp', 'Market risk premium', 3, 7, 0.01, 4.41, 0.01, '%', 2],
        ['rf', 'Risk-free rate', 2, 7, 0.05, 5.1, 0.01, '%', 2], ['g', 'Terminal growth', 0, 4, 0.1, 2.5, 0.01, '%', 1],
        ['exitMult', 'Exit multiple', 4, 25, 0.01, 16.09, 1, '×', 2, 16.091402], ['tvWeightGordon', 'Weight on Gordon growth', 0, 100, 1, 50, 0.01, '%', 0],
        ['sgaOverride', 'Marketing % of revenue from 2028', 28, 45, 0.1, 39.2, 0.01, '%', 1, null], ['effGain', 'Efficiency gain per year (other costs)', 0, 3, 0.1, 1, 0.01, ' pts', 1],
        ['targetDEbitda', 'Debt ÷ EBITDA target in 2030', 0, 7.6, 0.1, 1, 1, '×', 1], ['growthMult', 'Growth multiplier (0.7 = 30% lower)', 0.5, 1.5, 0.05, 1, 1, '×', 2]
      ];
      var state = { c: 'base' }, inputs = {}, sliders = el('div', { class: 'sliders' });
      S.forEach(function (d) {
        var out = el('output', {}), inp = el('input', { type: 'range', min: d[2], max: d[3], step: d[4], value: d[5], id: 's-' + d[0] });
        inp.addEventListener('input', calc); inputs[d[0]] = { inp: inp, out: out };
        sliders.appendChild(el('div', { class: 'slider' }, [el('label', { for: 's-' + d[0] }, [el('span', {}, P.say(d[1])), out]), inp]));
      });
      var cases = el('div', { class: 'chips' }, ['base', 'bull', 'bear'].map(function (c) {
        return el('button', { class: 'chip', 'aria-pressed': String(c === 'base'), text: c.charAt(0).toUpperCase() + c.slice(1) + ' case', onclick: function () {
          state.c = c; cases.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); this.setAttribute('aria-pressed', 'true'); calc();
        } });
      }));
      var cash = el('input', { type: 'checkbox' }); cash.checked = true; cash.addEventListener('change', calc);
      var price = el('span', { class: 'clock' }), vs = el('span', { class: 'note' }), verdict = el('div', { class: 'verdict' }), coeLine = el('div', { class: 'note num' });
      var rowsT = el('table', {}), bridgeT = el('table', { class: 'kv' }), tests = Model.selfTest(), ok = tests.every(function (t) { return t.pass; });
      var reset = el('button', { class: 'small', text: 'Reset', onclick: function () {
        S.forEach(function (d) { inputs[d[0]].inp.value = d[5]; }); cash.checked = true; state.c = 'base';
        cases.querySelectorAll('.chip').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === 0)); }); calc();
      } });
      function f1(x) { return (x < 0 ? '−' : '') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
      function money(x) { return (x < 0 ? '−$' : '$') + Math.abs(x).toFixed(2); }
      function fill(t, cols, rows) {
        t.textContent = '';
        if (cols) t.appendChild(el('thead', {}, el('tr', {}, cols.map(function (c) { return el('th', { scope: 'col', text: c }); }))));
        t.appendChild(el('tbody', {}, rows.map(function (r) { return el('tr', { class: r.strong ? 'strong' : null }, r.cells.map(function (c, i) { return el('td', { class: !cols && !i ? 'wrap' : null }, i ? c : P.say(c)); })); })));
      }
      function calc() {
        var o = { case: state.c, addCash: cash.checked };
        S.forEach(function (d) {
          var v = parseFloat(inputs[d[0]].inp.value), atDefault = Math.abs(v - d[5]) < 1e-9;
          inputs[d[0]].out.textContent = v.toFixed(d[8]) + d[7];
          o[d[0]] = (atDefault && d.length > 9) ? d[9] : v * d[6];     // exact workbook value when the slider is untouched
        });
        var coe = o.rf + o.beta * o.mrp;
        coeLine.textContent = 'Cost of equity = ' + (o.rf * 100).toFixed(2) + '% + ' + o.beta.toFixed(2) + ' × ' + (o.mrp * 100).toFixed(2) + '% = ' + (coe * 100).toFixed(2) + '%';
        if (coe - o.g < 0.01) { price.textContent = 'n/a'; vs.textContent = ''; verdict.className = 'verdict hold'; verdict.textContent = 'Cost of equity must be at least one point above terminal growth.'; rowsT.textContent = ''; bridgeT.textContent = ''; return; }
        var d = Model.run(o), mp = Model.MARKET_PRICE, diff = d.price / mp - 1;
        price.textContent = money(d.price);
        vs.textContent = ' ' + (diff >= 0 ? '+' : '−') + Math.abs(diff * 100).toFixed(1) + '% vs $' + mp.toFixed(2);
        if (diff < -0.05) { verdict.className = 'verdict sell'; verdict.textContent = 'Still a SELL: more than 5% below the market price.'; }
        else if (diff <= 0.05) { verdict.className = 'verdict hold'; verdict.textContent = 'HOLD territory: within 5% of the market price. This would flip our call.'; }
        else { verdict.className = 'verdict buy'; verdict.textContent = 'BUY territory: more than 5% above the market price. This would flip our call.'; }
        var R = d.rows, row = function (label, key, strong) { return { strong: strong, cells: [label].concat(R.map(function (r) { return f1(r[key]); })) }; };
        fill(rowsT, [''].concat(R.map(function (r) { return r.year + 'E'; })), [
          row('Revenue', 'rev'), { cells: ['Marketing %'].concat(R.map(function (r) { return (r.sga * 100).toFixed(1) + '%'; })) },
          row('EBITDA', 'ebitda'), row('NOPAT', 'nopat'), row('− CAPEX', 'capex'), row('Unlevered FCF', 'ufcf'),
          row('+ Net borrowing', 'netBorrow'), row('FCFE', 'fcfe', true), row('Discounted FCFE', 'dfcfe')]);
        fill(bridgeT, null, [
          { cells: ['PV of FCFE 2026–2030', f1(d.pvFcfe)] }, { cells: ['PV of terminal value: Gordon growth', f1(d.pvGordon)] },
          { cells: ['PV of terminal value: exit multiple', f1(d.pvExit)] }, { cells: ['PV of terminal value used', f1(d.pvTv)] },
          { cells: ['Cash and investments', o.addCash ? f1(Model.CASH) : '0.0'] }, { cells: ['Equity value', f1(d.equity)], strong: true },
          { cells: ['Implied share price', money(d.price)], strong: true }]);
      }
      host.appendChild(el('div', { class: 'split' }, [
        el('div', {}, [cases, el('div', { class: 'panel' }, sliders), el('label', { class: 'check' }, [cash, ' Add $712.2M of cash and investments'])]),
        el('div', {}, [
          el('div', { class: 'panel', 'aria-live': 'polite' }, [el('div', { class: 'row', style: 'justify-content:space-between' }, [el('div', {}, [price, vs]), reset]), verdict, coeLine]),
          el('div', { class: 'scroll' }, bridgeT), el('div', { class: 'scroll', style: 'margin-top:.6rem' }, rowsT),
          el('p', { id: 'testSummary', class: ok ? 'note test-pass' : 'test-fail', text: ok ? 'Model check: matches all ' + tests.length + ' workbook prices.' : 'MODEL CHECK FAILED: do not use this calculator.' })
        ])
      ]));
      calc();
    },
    glossary: function (host) {
      var list = el('div', { class: 'gloss' }), count = el('span', { class: 'note' });
      var search = el('input', { type: 'search', placeholder: 'Search terms', 'aria-label': 'Search terms' });
      function draw() {
        var t = search.value.trim().toLowerCase(); list.textContent = '';
        var g = GLOSSARY.filter(function (x) { return !t || [].concat.apply([], x).join(' ').toLowerCase().indexOf(t) >= 0; });
        g.forEach(function (x) { list.appendChild(el('div', { class: 'idea' }, [el('h3', { text: x[0] }), el('p', { text: x[1] }), el('p', { class: 'eg' }, [el('span', { class: 'lab', text: 'In our model' }), x[2]])])); });
        count.textContent = g.length + ' terms';
      }
      search.addEventListener('input', draw);
      host.appendChild(el('div', { class: 'row', style: 'justify-content:space-between' }, [el('h1', { text: 'Glossary' }), el('div', { class: 'row' }, [search, count])]));
      host.appendChild(list); draw();
    }
  };

  function render() {
    var s = parse();
    if (P.hideTip) P.hideTip();
    app.textContent = '';
    topbar(s);
    if (!s.who) { document.title = 'HIMS pitch prep'; landing(); window.scrollTo(0, 0); return; }
    P.setWho(s.who);
    var M = MEMBERS[s.who];
    document.title = 'HIMS pitch prep — ' + M.name;
    var side = el('nav', { class: 'side', 'aria-label': 'Sections' }, GROUPS.map(function (g) {
      return el('div', { class: 'side-group' }, [el('div', { class: 'lab', text: g[0] })].concat(g[1].map(function (t) {
        return el('a', { href: href(s.who, t[0]), class: t[0] === s.tab ? 'on' : null, 'aria-current': t[0] === s.tab ? 'page' : null, text: t[1] });
      })));
    }));
    var content = el('main', { class: 'content' }), r = NO_RAIL[s.tab] ? null : rail(s.who);
    app.appendChild(el('div', { class: 'shell' + (r ? '' : ' no-rail') }, [side, content, r]));
    SECTIONS[s.tab](content, s, M);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', render);
  render();
})();
