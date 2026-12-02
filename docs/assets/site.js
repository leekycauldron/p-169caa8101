// Shared helpers: navigation, theme, chosen member, card marks (localStorage only; nothing leaves the device).
(function () {
  'use strict';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('prep.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('prep.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (Array.isArray(kids) ? kids : kids === undefined ? [] : [kids]).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return n;
  }

  var SECTIONS = {
    thesis: 'Thesis', history: 'Historical data', revenue: 'Revenue forecast', opmodel: 'Operating model & FCFE',
    coe: 'Cost of equity', dcf: 'DCF & terminal value', comps: 'Comparables', sens: 'Sensitivity & scenarios',
    risks: 'Risks', concepts: 'Course concepts'
  };
  var LEVELS = { core: 'Core', followup: 'Follow-up', curveball: 'Curveball' };
  var OWNER = { history: 'lydia', revenue: 'gareth', opmodel: 'alexander', coe: 'alis', dcf: 'alis', comps: 'bryson', sens: 'bryson' };
  var NAMES = { lydia: 'Lydia', gareth: 'Gareth', alexander: 'Alexander', alis: 'Alis', bryson: 'Bryson' };
  var ORDER = ['lydia', 'gareth', 'alexander', 'alis', 'bryson'];

  function who() { var w = store.get('who', null); return NAMES[w] ? w : null; }
  function setWho(w) { store.set('who', w); }
  function ownSections(w) { return Object.keys(OWNER).filter(function (s) { return OWNER[s] === w; }); }

  // marks: { cardId: 'got' | 'shaky' | 'missed' } per member name ('guest' if none chosen)
  function marksKey(w) { return 'marks.' + (w || who() || 'guest'); }
  function marks(w) { return store.get(marksKey(w), {}); }
  function setMark(id, m, w) { var all = marks(w); if (m) all[id] = m; else delete all[id]; store.set(marksKey(w), all); }

  // Turn "W11" in a reference line into a link to the Hard questions page.
  function refNodes(text) {
    var out = [], re = /\bW(\d+)\b/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push(el('a', { href: 'hard.html#W' + m[1], text: 'W' + m[1] }));
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  // `code` spans in the markdown source become <code>.
  function rich(text) {
    var parts = String(text).split('`'), out = [];
    parts.forEach(function (p, i) { if (p) out.push(i % 2 ? el('code', { text: p }) : p); });
    return out;
  }

  // ---- glossary terms inside answers: dotted underline; definition on hover, focus or tap ----
  var glossRe = null, glossMap = {};
  function glossInit() {
    if (glossRe !== null) return;
    if (!window.GLOSSARY) { glossRe = false; return; }
    var keys = [];
    window.GLOSSARY.forEach(function (g) {
      [g[0].replace(/\s*\(.*?\)/g, '')].concat(g[3] || []).forEach(function (k) {
        if (k.indexOf(' / ') >= 0) return;
        glossMap[k.toLowerCase()] = g; keys.push(k);
      });
    });
    keys.sort(function (a, b) { return b.length - a.length; });
    var alt = keys.map(function (k) { return k.replace(/[^A-Za-z0-9 ]/g, '\\$&'); }).join('|');
    glossRe = new RegExp('(^|[^A-Za-z0-9])(' + alt + ')(?![A-Za-z0-9])', 'gi');
  }
  var tip = null, tipFor = null;
  function hideTip() { if (tip) tip.hidden = true; if (tipFor) tipFor.setAttribute('aria-expanded', 'false'); tipFor = null; }
  function showTip(node, g) {
    if (!tip) {
      tip = el('div', { class: 'tip', role: 'tooltip', id: 'gloss-tip', hidden: true });
      document.body.appendChild(tip);
      document.addEventListener('click', function (e) { if (tipFor && e.target !== tipFor) hideTip(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
      window.addEventListener('scroll', hideTip, { passive: true });
    }
    if (tipFor && tipFor !== node) tipFor.setAttribute('aria-expanded', 'false');
    tip.textContent = '';
    tip.appendChild(el('b', { text: g[0] }));
    tip.appendChild(el('div', { text: g[1] }));
    tip.appendChild(el('div', { class: 'note' }, [el('span', { class: 'lab', text: 'In our model' }), g[2]]));
    tip.hidden = false; tipFor = node; node.setAttribute('aria-expanded', 'true');
    var r = node.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 16);
    tip.style.width = w + 'px';
    tip.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    var h = tip.offsetHeight, below = r.bottom + 6;
    tip.style.top = (below + h > window.innerHeight - 8 && r.top - h - 6 > 0 ? r.top - h - 6 : below) + 'px';
  }
  function termNode(text, g) {
    var n = el('span', { class: 'term', tabindex: '0', role: 'button', 'aria-describedby': 'gloss-tip', 'aria-expanded': 'false', text: text });
    n.addEventListener('mouseenter', function () { showTip(n, g); });
    n.addEventListener('mouseleave', function () { if (document.activeElement !== n) hideTip(); });
    n.addEventListener('focus', function () { showTip(n, g); });
    n.addEventListener('blur', hideTip);
    n.addEventListener('click', function (e) { e.stopPropagation(); showTip(n, g); });
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showTip(n, g); } });
    return n;
  }
  // Text -> nodes, with `code` spans kept and the first mention of each glossary term marked.
  function say(text) {
    glossInit();
    var seen = {}, out = [];
    rich(text).forEach(function (part) {
      if (typeof part !== 'string' || !glossRe) { out.push(part); return; }
      var last = 0, m; glossRe.lastIndex = 0;
      while ((m = glossRe.exec(part))) {
        var g = glossMap[m[2].toLowerCase()], start = m.index + m[1].length;
        if (!g || seen[g[0]]) continue;
        seen[g[0]] = true;
        if (start > last) out.push(part.slice(last, start));
        out.push(termNode(m[2], g));
        last = start + m[2].length;
      }
      if (last < part.length) out.push(part.slice(last));
    });
    return out;
  }

  function qaCard(c, opts) {
    opts = opts || {};
    var back = el('div', { class: 'back', hidden: !opts.open });
    var m = marks()[c.id];
    var markTag = el('span', { class: 'tag mark-' + (m || 'none'), text: m ? { got: 'Got it', shaky: 'Shaky', missed: 'Missed' }[m] : '' });
    if (!m) markTag.hidden = true;
    var btns = ['got', 'shaky', 'missed'].map(function (k) {
      return el('button', {
        class: 'small ' + k, 'aria-pressed': String(m === k), text: { got: 'Got it', shaky: 'Shaky', missed: 'Missed' }[k],
        onclick: function () {
          var cur = marks()[c.id] === k ? null : k;
          setMark(c.id, cur);
          btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === this && !!cur)); }, this);
          markTag.hidden = !cur; markTag.className = 'tag mark-' + (cur || 'none');
          markTag.textContent = cur ? { got: 'Got it', shaky: 'Shaky', missed: 'Missed' }[cur] : '';
          if (opts.onmark) opts.onmark(c, cur);
        }
      });
    });
    back.appendChild(el('p', { class: 'say' }, [el('span', { class: 'lab', text: 'Say' })].concat(say(c.a))));
    if (c.more) back.appendChild(el('p', { class: 'more' }, [el('span', { class: 'lab', text: 'If pushed' })].concat(say(c.more))));
    if (c.ref) back.appendChild(el('p', { class: 'ref' }, [el('span', { class: 'lab', text: 'Ref' })].concat(
      [].concat.apply([], rich(c.ref).map(function (n) { return typeof n === 'string' ? refNodes(n) : [n]; })))));
    back.appendChild(el('div', { class: 'marks' }, btns));
    var head = el('button', {
      class: 'q', 'aria-expanded': String(!!opts.open),
      onclick: function () { back.hidden = !back.hidden; head.setAttribute('aria-expanded', String(!back.hidden)); }
    }, [
      el('span', { class: 'tag', text: c.id }),
      el('span', { class: 'tag', text: SECTIONS[c.section] || c.section }),
      el('span', { class: 'tag ' + c.level, text: LEVELS[c.level] || c.level }),
      c.open ? el('span', { class: 'tag open', text: 'Open item' }) : null,
      markTag,
      el('span', { class: 'qtext', text: c.q })
    ]);
    return el('article', { class: 'qa', id: 'card-' + c.id }, [head, back]);
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmtClock(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }

  function chrome() {
    var theme = store.get('theme', null);
    if (!theme) theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    var page = document.body.getAttribute('data-page');
    var w = who();
    var links = [
      ['home', 'index.html', 'Home'],
      ['member', 'member.html' + (w ? '?who=' + w : ''), w ? 'My page' : 'Members'],
      ['qa', 'qa.html', 'Q&A'], ['hard', 'hard.html', 'Hard questions'], ['numbers', 'numbers.html', 'Numbers'],
      ['whatif', 'whatif.html', 'What-if'], ['glossary', 'glossary.html', 'Glossary']
    ];
    var header = el('header', { class: 'top' }, el('div', { class: 'top-in' }, [
      el('a', { class: 'brand', href: 'index.html', text: 'HIMS prep' }),
      el('nav', { class: 'nav', 'aria-label': 'Site' }, links.map(function (l) {
        return el('a', { href: l[1], class: l[0] === page ? 'on' : null, 'aria-current': l[0] === page ? 'page' : null, text: l[2] });
      })),
      w ? el('span', { class: 'who', text: NAMES[w] }) : null,
      el('button', {
        class: 'ghost', 'aria-label': 'Switch light or dark theme', text: '◐',
        onclick: function () {
          var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', t); store.set('theme', t);
        }
      })
    ]));
    document.body.insertBefore(header, document.body.firstChild);
    document.body.appendChild(el('footer', {}, 'Study aid for Group 13, not a graded deliverable. Answers are drafts until the member who owns the section has checked them against the model. Progress is stored only in this browser.'));
  }

  window.Prep = {
    store: store, el: el, SECTIONS: SECTIONS, LEVELS: LEVELS, OWNER: OWNER, NAMES: NAMES, ORDER: ORDER,
    who: who, setWho: setWho, ownSections: ownSections, marks: marks, setMark: setMark,
    qaCard: qaCard, rich: rich, say: say, refNodes: refNodes, shuffle: shuffle, fmtClock: fmtClock
  };
  if (document.body) chrome(); else document.addEventListener('DOMContentLoaded', chrome);
})();
