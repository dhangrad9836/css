/* =========================================================================
   Lesson page — reads ?d=NN, renders the walkthrough for that day.
   ========================================================================= */
(function () {
  'use strict';

  var C = window.CSS100;
  var DAYS = C.days();
  if (!DAYS.length) {
    document.getElementById('dayTitle').textContent = 'Lessons are still loading';
    return;
  }

  var requested = parseInt(new URLSearchParams(location.search).get('d'), 10);
  var index = -1;
  for (var i = 0; i < DAYS.length; i++) {
    if (DAYS[i].d === requested) index = i;
  }
  if (index < 0) {
    index = 0;
    requested = DAYS[0].d;
  }
  var day = DAYS[index];
  var prev = DAYS[index - 1] || null;
  var next = DAYS[index + 1] || null;

  var stage = document.getElementById('stage');
  var codeEl = document.getElementById('code');
  var copyBtn = document.getElementById('copyBtn');
  var jsTab = document.getElementById('jsTab');
  var doneBtn = document.getElementById('doneBtn');
  var savedFlag = document.getElementById('savedFlag');
  var miniProgress = document.getElementById('miniProgress');

  var currentTab = 'css';
  var codeMap = {
    css: day.css || '',
    html: day.html || '',
    js: day.js || ''
  };

  /* ---------- text helpers ---------- */
  function inline(text) {
    return C.esc(text).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function levelDots(level) {
    var out = '';
    for (var n = 1; n <= 3; n++) {
      out += '<i' + (n <= (level || 1) ? ' class="on"' : '') + '></i>';
    }
    return out;
  }

  /* ---------- head ---------- */
  document.title = 'Day ' + C.pad(day.d) + ' — ' + day.title + ' — 100 Days of CSS';
  document.getElementById('dayNum').textContent = 'Day ' + C.pad(day.d);
  document.getElementById('dayCat').textContent = day.cat;
  document.getElementById('crumbCat').textContent = day.cat;
  document.getElementById('dayTitle').textContent = day.title;
  document.getElementById('dayBlurb').textContent = day.blurb || '';
  document.getElementById('dayLevel').innerHTML = levelDots(day.level) +
    '<span class="sr-only">Difficulty ' + (day.level || 1) + ' of 3</span>';

  var concepts = document.getElementById('dayConcepts');
  (day.concepts || []).forEach(function (concept) {
    var span = document.createElement('span');
    span.className = 'chip';
    span.textContent = concept;
    concepts.appendChild(span);
  });

  /* ---------- preview ---------- */
  var frame = C.makeFrame(day);
  stage.appendChild(frame);

  document.getElementById('resetBtn').addEventListener('click', function () {
    stage.innerHTML = '';
    stage.appendChild(C.makeFrame(day));
    C.toast('Preview restarted');
  });

  /* ---------- walkthrough ---------- */
  var stepsEl = document.getElementById('steps');
  (day.steps || []).forEach(function (step) {
    var title = Array.isArray(step) ? step[0] : step;
    var body = Array.isArray(step) ? step[1] : '';
    var li = document.createElement('li');
    var h3 = document.createElement('h3');
    h3.textContent = title;
    li.appendChild(h3);
    if (body) {
      var p = document.createElement('p');
      p.innerHTML = inline(body);
      li.appendChild(p);
    }
    stepsEl.appendChild(li);
  });

  if (day.challenge) {
    var box = document.getElementById('challenge');
    box.hidden = false;
    document.getElementById('challengeBody').innerHTML = inline(day.challenge);
  }

  /* ---------- code tabs ---------- */
  function paintCode() {
    codeEl.className = 'language-' + currentTab;
    codeEl.innerHTML = C.highlight(codeMap[currentTab], currentTab);
    codeEl.parentElement.scrollTop = 0;
  }

  function selectTab(tab) {
    currentTab = tab;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (btn) {
      var active = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    paintCode();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (btn) {
    btn.addEventListener('click', function () { selectTab(btn.dataset.tab); });
  });

  if (day.js) {
    jsTab.hidden = false;
  } else {
    delete codeMap.js;
  }

  selectTab('css');

  copyBtn.addEventListener('click', function () {
    var label = currentTab === 'js' ? 'script.js' : currentTab === 'html' ? 'index.html' : 'style.css';
    C.copyText(codeMap[currentTab]).then(function () {
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('is-copied');
      C.toast('Copied ' + label);
      setTimeout(function () {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('is-copied');
      }, 1600);
    }).catch(function () {
      C.toast('Could not copy — select the code and copy manually.');
    });
  });

  /* ---------- completion ---------- */
  function paintDone() {
    var done = C.store.isDone(day.d);
    doneBtn.classList.toggle('is-done', done);
    doneBtn.setAttribute('aria-pressed', done ? 'true' : 'false');
    doneBtn.textContent = done ? '✓ Day complete' : 'Mark day complete';
    miniProgress.textContent = C.store.count() + ' / 100';
  }

  doneBtn.addEventListener('click', function () {
    C.store.setDone(day.d, !C.store.isDone(day.d));
    paintDone();
    if (C.store.isDone(day.d)) {
      savedFlag.textContent = 'Saved';
      savedFlag.classList.add('show');
      clearTimeout(savedFlag._t);
      savedFlag._t = setTimeout(function () { savedFlag.classList.remove('show'); }, 1800);
      C.toast('Day ' + C.pad(day.d) + ' logged');
    } else {
      C.toast('Day ' + C.pad(day.d) + ' unmarked');
    }
  });

  document.addEventListener('progresschange', paintDone);
  paintDone();

  /* ---------- pager ---------- */
  var pager = document.getElementById('pager');

  function pagerLink(target, direction) {
    if (!target) {
      return '<a class="pager__link" href="./" aria-disabled="false">' +
        '<span class="pager__k">' + (direction === 'prev' ? '← Back' : 'Done →') + '</span>' +
        '<span class="pager__t">The full 100-day map</span></a>';
    }
    return '<a class="pager__link' + (direction === 'next' ? ' pager__link--next' : '') +
      '" href="day.html?d=' + target.d + '">' +
      '<span class="pager__k">' + (direction === 'prev' ? '← Day ' + C.pad(target.d) : 'Day ' + C.pad(target.d) + ' →') + '</span>' +
      '<span class="pager__t">' + C.esc(target.title) + '</span></a>';
  }

  pager.innerHTML = pagerLink(prev, 'prev') + pagerLink(next, 'next');

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft' && prev) location.href = 'day.html?d=' + prev.d;
    if (e.key === 'ArrowRight' && next) location.href = 'day.html?d=' + next.d;
  });
})();
