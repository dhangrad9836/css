/* =========================================================================
   Home page — renders the 100-day map, filters, and progress.
   ========================================================================= */
(function () {
  'use strict';

  var C = window.CSS100;
  var DAYS = C.days();
  var grid = document.getElementById('grid');
  var empty = document.getElementById('empty');
  var resultCount = document.getElementById('resultCount');
  var searchInput = document.getElementById('filter');
  var chips = Array.prototype.slice.call(document.querySelectorAll('#catChips .chip'));
  var state = C.store.get();

  var activeCat = 'All';
  var query = '';

  /* ---------- render cards ---------- */
  function conceptsLine(day) {
    return (day.concepts || []).slice(0, 3).join(' · ');
  }

  function makeCard(day) {
    var a = document.createElement('a');
    a.className = 'card';
    a.href = 'day.html?d=' + day.d;
    a.dataset.d = String(day.d);
    a.dataset.cat = day.cat;
    a._day = day;
    a.innerHTML =
      '<div class="thumb"><span class="thumb__ghost"><span>' + C.pad(day.d) + '</span></span></div>' +
      '<span class="card__check" aria-hidden="true">✓</span>' +
      '<div class="card__body">' +
        '<div class="card__top">' +
          '<span class="daynum">Day ' + C.pad(day.d) + '</span>' +
          '<span class="cat" data-cat="' + C.esc(day.cat) + '">' + C.esc(day.cat) + '</span>' +
        '</div>' +
        '<h3 class="card__title">' + C.esc(day.title) + '</h3>' +
        '<p class="card__meta">' + C.esc(conceptsLine(day)) + '</p>' +
      '</div>';
    return a;
  }

  DAYS.forEach(function (day) {
    grid.appendChild(makeCard(day));
  });

  var cards = Array.prototype.slice.call(grid.children);

  /* keep the chip counts honest */
  chips.forEach(function (chip) {
    var label = chip.querySelector('.chip__n');
    if (!label) return;
    var cat = chip.dataset.cat;
    var n = cat === 'All' ? DAYS.length : DAYS.filter(function (day) { return day.cat === cat; }).length;
    label.textContent = String(n);
  });

  /* ---------- thumbnails: mount near the viewport only ---------- */
  function fit(card) {
    if (!card._frame) return;
    var w = card.querySelector('.thumb').clientWidth;
    if (!w) return;
    card._frame.style.transform = 'scale(' + (w / 800) + ')';
  }

  function mount(card) {
    if (card._frame || card.hidden) return;
    var wrap = card.querySelector('.thumb');
    if (!wrap) return;
    var frame = C.makeFrame(card._day);
    wrap.appendChild(frame);
    card._frame = frame;
    card.classList.add('is-mounted');
    fit(card);
  }

  function unmount(card) {
    if (!card._frame) return;
    card._frame.remove();
    card._frame = null;
    card.classList.remove('is-mounted');
  }

  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) mount(entry.target);
        else unmount(entry.target);
      });
    }, { rootMargin: '360px 0px' });
    cards.forEach(function (card) { io.observe(card); });
  } else {
    cards.forEach(mount);
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      cards.forEach(function (card) { if (card._frame) fit(card); });
    }, 120);
  });

  /* ---------- progress chrome ---------- */
  var ringBar = document.getElementById('ringBar');
  var pctEl = document.getElementById('pct');
  var doneEl = document.getElementById('doneCount');
  var streakEl = document.getElementById('streak');
  var nextUp = document.getElementById('nextUp');
  var nextUpTitle = document.getElementById('nextUpTitle');
  var topContinue = document.getElementById('topContinue');
  var heroContinue = document.getElementById('heroContinue');
  var heroNote = document.getElementById('heroNote');

  function nextIncomplete() {
    for (var i = 0; i < DAYS.length; i++) {
      if (!state.completed[DAYS[i].d]) return DAYS[i];
    }
    return DAYS[DAYS.length - 1] || null;
  }

  function paintProgress() {
    state = C.store.get();
    var done = C.store.count(state);
    var pct = Math.round((done / 100) * 100);
    pctEl.textContent = String(pct);
    doneEl.textContent = String(done);
    if (ringBar) {
      var circumference = 2 * Math.PI * 52;
      ringBar.style.strokeDashoffset = String(circumference * (1 - done / 100));
    }

    var streak = C.store.streak(state);
    if (streak > 0) {
      streakEl.textContent = streak + (streak === 1 ? ' day streak' : ' day streak') + ' — keep it alive';
    } else if (done > 0) {
      streakEl.textContent = 'Start a new streak today';
    } else {
      streakEl.textContent = 'No streak yet — finish day 1';
    }

    var next = nextIncomplete();
    if (next) {
      nextUp.href = 'day.html?d=' + next.d;
      nextUpTitle.textContent = 'Day ' + C.pad(next.d) + ' · ' + next.title;
      if (topContinue) {
        topContinue.href = 'day.html?d=' + next.d;
        topContinue.textContent = done === 0 ? 'Start day 1' : 'Day ' + C.pad(next.d);
      }
      if (heroContinue) {
        heroContinue.href = 'day.html?d=' + next.d;
        heroContinue.textContent = done === 0 ? 'Start with day 1 →' : 'Continue with day ' + next.d + ' →';
      }
      if (heroNote) {
        heroNote.textContent = done === 0
          ? 'No frameworks. No build tools. Just the cascade.'
          : done + ' of 100 done. The next one takes ten minutes.';
      }
    }

    cards.forEach(function (card) {
      card.classList.toggle('is-done', Boolean(state.completed[card.dataset.d]));
    });
  }

  document.addEventListener('progresschange', paintProgress);

  /* ---------- filtering ---------- */
  function haystack(day) {
    return [
      'day ' + day.d,
      day.title,
      day.blurb,
      day.cat,
      (day.concepts || []).join(' ')
    ].join(' ').toLowerCase();
  }

  function applyFilters() {
    var q = query.trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var day = card._day;
      var catOk = activeCat === 'All' || day.cat === activeCat;
      var textOk = !q || haystack(day).indexOf(q) !== -1;
      var visible = catOk && textOk;
      card.hidden = !visible;
      if (visible) shown++;
      else unmount(card);
    });

    resultCount.textContent = 'Showing ' + shown + (shown === 1 ? ' day' : ' days') +
      (activeCat === 'All' ? '' : ' · ' + activeCat);
    empty.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeCat = chip.dataset.cat;
      chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
      applyFilters();
    });
  });

  var searchTimer;
  searchInput.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      query = searchInput.value;
      applyFilters();
    }, 90);
  });

  document.getElementById('clearSearch').addEventListener('click', function () {
    searchInput.value = '';
    query = '';
    activeCat = 'All';
    chips.forEach(function (c) { c.classList.toggle('is-active', c.dataset.cat === 'All'); });
    applyFilters();
    searchInput.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      query = '';
      applyFilters();
      searchInput.blur();
    }
  });

  /* ---------- reset ---------- */
  document.getElementById('resetProgress').addEventListener('click', function () {
    if (!C.store.count(state)) {
      C.toast('Nothing to reset yet.');
      return;
    }
    if (window.confirm('Clear all saved days? This only affects this browser.')) {
      C.store.reset();
      paintProgress();
      applyFilters();
      C.toast('Progress cleared.');
    }
  });

  /* ---------- boot ---------- */
  paintProgress();
  applyFilters();
})();
