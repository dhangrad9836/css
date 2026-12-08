/* =========================================================================
   100 Days of CSS — shared runtime
   Data access, progress store, syntax highlighting, preview frames.
   No dependencies. Attaches window.CSS100.
   ========================================================================= */
(function () {
  'use strict';

  /* ---------- data ---------- */
  function days() {
    var list = (window.DAYS || []).slice();
    list.sort(function (a, b) { return a.d - b.d; });
    return list;
  }

  function byId(n) {
    var list = days();
    for (var i = 0; i < list.length; i++) {
      if (list[i].d === n) return list[i];
    }
    return null;
  }

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* ---------- escaping ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /* ---------- syntax highlighting ---------- */
  function run(code, re, fn) {
    var out = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(code)) !== null) {
      if (m[0] === '') { re.lastIndex++; continue; }
      out += esc(code.slice(last, m.index));
      out += fn(m);
      last = m.index + m[0].length;
    }
    out += esc(code.slice(last));
    return out;
  }

  var CSS_RE = new RegExp(
    '(\\/\\*[\\s\\S]*?\\*\\/)|' +                       // 1 comment
    '("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|' + // 2 string
    '(@[a-zA-Z-]+)|' +                                   // 3 at-rule
    '(#[0-9a-fA-F]{3,8}\\b)|' +                          // 4 hex colour
    '([a-zA-Z-]+)(?=\\()|' +                             // 5 function name
    '(::?[a-zA-Z-]+)|' +                                 // 6 pseudo selector
    '([a-zA-Z-]+)(?=\\s*:)|' +                           // 7 property
    '(-?\\d*\\.?\\d+(?:px|rem|em|%|s|ms|vh|vw|vmin|vmax|fr|deg|turn|ch|ex|cqi|dvh|svh)?\\b)|' + // 8 number
    '(\\.[a-zA-Z_-][\\w-]*)|' +                          // 9 class selector
    '([{}();:,])',                                       // 10 punctuation
    'g'
  );

  function highlightCSS(code) {
    return run(code, CSS_RE, function (m) {
      if (m[1]) return '<span class="tok-c">' + esc(m[1]) + '</span>';
      if (m[2]) return '<span class="tok-s">' + esc(m[2]) + '</span>';
      if (m[3]) return '<span class="tok-k">' + esc(m[3]) + '</span>';
      if (m[4]) return '<span class="tok-n">' + esc(m[4]) + '</span>';
      if (m[5]) return '<span class="tok-f">' + esc(m[5]) + '</span>';
      if (m[6]) return '<span class="tok-a">' + esc(m[6]) + '</span>';
      if (m[7]) return '<span class="tok-k">' + esc(m[7]) + '</span>';
      if (m[8]) return '<span class="tok-n">' + esc(m[8]) + '</span>';
      if (m[9]) return '<span class="tok-t">' + esc(m[9]) + '</span>';
      if (m[10]) return '<span class="tok-p">' + esc(m[10]) + '</span>';
      return esc(m[0]);
    });
  }

  var HTML_RE = /(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w-]*)|(\/?>)|([a-zA-Z-]+)(?==)|(=)("[^"]*"|'[^']*')/g;

  function highlightHTML(code) {
    return run(code, HTML_RE, function (m) {
      if (m[1]) return '<span class="tok-c">' + esc(m[1]) + '</span>';
      if (m[3]) return '<span class="tok-p">' + esc(m[2]) + '</span><span class="tok-t">' + esc(m[3]) + '</span>';
      if (m[4]) return '<span class="tok-p">' + esc(m[4]) + '</span>';
      if (m[5]) return '<span class="tok-a">' + esc(m[5]) + '</span>';
      if (m[6]) return '<span class="tok-p">=</span><span class="tok-s">' + esc(m[7]) + '</span>';
      return esc(m[0]);
    });
  }

  function highlightJS(code) {
    // light touch: comments, strings, numbers, keywords.
    var re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(-?\b\d*\.?\d+\b)|(\b(?:const|let|var|function|return|if|else|for|while|new|class|this|true|false|null|addEventListener|document|window)\b)/g;
    return run(code, re, function (m) {
      if (m[1]) return '<span class="tok-c">' + esc(m[1]) + '</span>';
      if (m[2]) return '<span class="tok-s">' + esc(m[2]) + '</span>';
      if (m[3]) return '<span class="tok-n">' + esc(m[3]) + '</span>';
      if (m[4]) return '<span class="tok-k">' + esc(m[4]) + '</span>';
      return esc(m[0]);
    });
  }

  function highlight(code, lang) {
    if (lang === 'html') return highlightHTML(code || '');
    if (lang === 'js') return highlightJS(code || '');
    return highlightCSS(code || '');
  }

  /* ---------- preview frames ---------- */
  var BASE_CSS = [
    '*,*::before,*::after{box-sizing:border-box}',
    'html,body{height:100%}',
    'body{margin:0;min-height:100%;padding:26px;display:grid;place-items:center;',
    'font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;',
    'background:#0f1117;color:#e9ecf5;-webkit-font-smoothing:antialiased;line-height:1.5}',
    'button{font:inherit;color:inherit}',
    'svg{display:block}',
    '::selection{background:#8b7cff;color:#0b0c10}'
  ].join('\n');

  function buildDoc(day) {
    var css = BASE_CSS + '\n' + (day.css || '');
    var js = day.js
      ? '<scr' + 'ipt>' + String(day.js).replace(/<\/script/gi, '<\\/script') + '</scr' + 'ipt>'
      : '';
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<style>' + css + '</style></head><body>' +
      (day.html || '') + js + '</body></html>';
  }

  function makeFrame(day, className) {
    var f = document.createElement('iframe');
    f.className = className || '';
    f.setAttribute('sandbox', 'allow-scripts');
    f.setAttribute('title', 'Live preview: ' + day.title);
    f.srcdoc = buildDoc(day);
    return f;
  }

  /* ---------- progress store ---------- */
  var KEY = 'css100.progress.v1';

  function emptyState() { return { completed: {} }; }

  function get() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return emptyState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.completed || typeof parsed.completed !== 'object') {
        return emptyState();
      }
      return { completed: parsed.completed };
    } catch (err) {
      return emptyState();
    }
  }

  function persist(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* private mode */ }
  }

  function isoDate(date) {
    var t = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return t.toISOString().slice(0, 10);
  }

  function previousISO(iso) {
    var p = iso.split('-').map(Number);
    var dt = new Date(p[0], p[1] - 1, p[2]);
    dt.setDate(dt.getDate() - 1);
    return isoDate(dt);
  }

  function count(state) {
    state = state || get();
    var n = 0, k;
    for (k in state.completed) {
      if (Object.prototype.hasOwnProperty.call(state.completed, k) && k !== 'null') n++;
    }
    return n;
  }

  function isDone(n, state) {
    state = state || get();
    return Boolean(state.completed[n]);
  }

  function setDone(n, done) {
    var state = get();
    if (done) state.completed[n] = isoDate(new Date());
    else delete state.completed[n];
    persist(state);
    document.dispatchEvent(new CustomEvent('progresschange', { detail: { day: n, done: done, state: state } }));
    return state;
  }

  function toggle(n) {
    return setDone(n, !isDone(n));
  }

  function streak(state) {
    state = state || get();
    var dates = {}, k;
    for (k in state.completed) {
      if (Object.prototype.hasOwnProperty.call(state.completed, k)) dates[state.completed[k]] = true;
    }
    var cursor = isoDate(new Date());
    if (!dates[cursor]) cursor = previousISO(cursor);
    var total = 0;
    while (dates[cursor]) { total++; cursor = previousISO(cursor); }
    return total;
  }

  function reset() {
    persist(emptyState());
    document.dispatchEvent(new CustomEvent('progresschange', { detail: { state: emptyState() } }));
  }

  /* ---------- tiny UI helpers ---------- */
  var toastTimer = null;
  function toast(message) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (err) { reject(err); }
    });
  }

  window.CSS100 = {
    days: days,
    byId: byId,
    pad: pad,
    esc: esc,
    highlight: highlight,
    buildDoc: buildDoc,
    makeFrame: makeFrame,
    toast: toast,
    copyText: copyText,
    store: {
      get: get,
      setDone: setDone,
      toggle: toggle,
      isDone: isDone,
      count: count,
      streak: streak,
      reset: reset
    }
  };
})();
