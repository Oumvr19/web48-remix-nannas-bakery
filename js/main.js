/* Nanna's Bakery — Web48 Remix #2 (concept non officiel) */
(function () {
  'use strict';

  // À remplir avec le numéro inscrit sur leur fiche Google (format +15065550000).
  // Tant qu'il est vide, les boutons « Appeler » mènent à la section « Nous trouver ».
  var PHONE = '';
  var MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent("Nanna's Bakery 608 Mountain Rd Moncton NB");

  var STORE_KEY = 'nanna-lang';
  var root = document.documentElement;
  var lang = 'fr';
  try { lang = localStorage.getItem(STORE_KEY) || 'fr'; } catch (e) {}
  if (lang !== 'fr' && lang !== 'en') lang = 'fr';

  var PRODUCTS = [
    { id: 'pie-blue', icon: 'ill-pie', fr: 'Tarte aux bleuets', en: 'Blueberry pie' },
    { id: 'pie-apple', icon: 'ill-pie', fr: 'Tarte aux pommes', en: 'Apple pie' },
    { id: 'pie-sugar', icon: 'ill-pie', fr: 'Tarte au sucre', en: 'Sugar pie' },
    { id: 'bread', icon: 'ill-loaf', fr: 'Pain maison', en: 'Homemade bread' },
    { id: 'rolls', icon: 'ill-rolls', fr: 'Petits pains (douzaine)', en: 'Dinner rolls (dozen)' },
    { id: 'squares', icon: 'ill-squares', fr: 'Boîte de carrés assortis', en: 'Assorted squares box' },
    { id: 'muffins', icon: 'ill-muffin', fr: 'Muffins (demi-douzaine)', en: 'Muffins (half dozen)' },
    { id: 'cookies', icon: 'ill-cookie', fr: 'Biscuits (douzaine)', en: 'Cookies (dozen)' }
  ];
  var MAX_QTY = 12;
  var qty = {};
  PRODUCTS.forEach(function (p) { qty[p.id] = 0; });

  var T = {
    fr: { minus: 'Retirer un', plus: 'Ajouter un', copied: 'Commande copiée. Gardez-la pour l\'appel.', copyFail: 'Copie impossible ici : notez votre commande.', empty: 'Ajoutez au moins une gâterie d\'abord.', pickup: 'Cueillette', forName: 'Pour', header: "Commande Nanna's Bakery", sep: ' : ' },
    en: { minus: 'Remove one', plus: 'Add one', copied: 'Order copied. Keep it handy for the call.', copyFail: 'Copy is not available here: jot your order down.', empty: 'Add at least one treat first.', pickup: 'Pickup', forName: 'For', header: "Nanna's Bakery order", sep: ': ' }
  };

  /* ---------- Langue ---------- */
  function applyLang(l) {
    lang = l;
    root.lang = l;
    document.querySelectorAll('[data-' + l + ']').forEach(function (el) {
      var v = el.getAttribute('data-' + l);
      if (el.tagName === 'TITLE') { document.title = v; } else { el.textContent = v; }
    });
    document.querySelectorAll('[data-' + l + '-content]').forEach(function (el) {
      el.setAttribute('content', el.getAttribute('data-' + l + '-content'));
    });
    document.querySelectorAll('[data-' + l + '-aria-label]').forEach(function (el) {
      el.setAttribute('aria-label', el.getAttribute('data-' + l + '-aria-label'));
    });
    var toggle = document.querySelector('[data-lang-toggle]');
    if (toggle) toggle.textContent = l === 'fr' ? 'EN' : 'FR';
    try { localStorage.setItem(STORE_KEY, l); } catch (e) {}
    renderToday();
    renderPicker();
    renderSlip();
  }

  /* ---------- Date sur l'ardoise ---------- */
  function renderToday() {
    var el = document.querySelector('[data-today]');
    if (!el) return;
    var d = new Date();
    var s = d.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', day: 'numeric', month: 'long' });
    el.textContent = s.charAt(0).toUpperCase() + s.slice(1);
  }

  /* ---------- Liens ---------- */
  function wireLinks() {
    document.querySelectorAll('[data-maps-link]').forEach(function (a) {
      a.href = MAPS_URL;
      a.target = '_blank';
      a.rel = 'noopener';
    });
    document.querySelectorAll('[data-call]').forEach(function (a) {
      a.href = PHONE ? 'tel:' + PHONE : '#visite';
    });
  }

  /* ---------- Menu mobile ---------- */
  function wireMenu() {
    var burger = document.querySelector('.burger');
    var menu = document.getElementById('menu');
    if (!burger || !menu) return;
    function close() {
      menu.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', burger.getAttribute('data-' + lang + '-aria-label'));
    }
    burger.addEventListener('click', function () {
      var open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? (lang === 'fr' ? 'Fermer le menu' : 'Close menu') : burger.getAttribute('data-' + lang + '-aria-label'));
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- Onglets de l'ardoise ---------- */
  function wireTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  }

  /* ---------- Commande ---------- */
  var picker = document.getElementById('picker');
  var slipItems = document.getElementById('slip-items');
  var slipEmpty = document.getElementById('slip-empty');
  var slipMeta = document.getElementById('slip-meta');
  var nameInput = document.getElementById('order-name');
  var dateInput = document.getElementById('order-date');
  var copied = document.getElementById('copied');

  function renderPicker() {
    if (!picker) return;
    var active = document.activeElement && document.activeElement.getAttribute('data-step');
    var activeId = document.activeElement && document.activeElement.getAttribute('data-id');
    picker.innerHTML = '';
    PRODUCTS.forEach(function (p) {
      var li = document.createElement('li');
      li.className = 'pick';
      var name = p[lang];
      li.innerHTML =
        '<svg aria-hidden="true"><use href="#' + p.icon + '"/></svg>' +
        '<span class="pick__name" id="name-' + p.id + '"></span>' +
        '<div class="stepper">' +
          '<button type="button" data-step="-1" data-id="' + p.id + '">−</button>' +
          '<output id="qty-' + p.id + '" aria-live="polite"></output>' +
          '<button type="button" data-step="1" data-id="' + p.id + '">+</button>' +
        '</div>';
      li.querySelector('.pick__name').textContent = name;
      li.querySelector('output').textContent = qty[p.id];
      var minus = li.querySelector('[data-step="-1"]');
      var plus = li.querySelector('[data-step="1"]');
      minus.setAttribute('aria-label', T[lang].minus + T[lang].sep + name);
      plus.setAttribute('aria-label', T[lang].plus + T[lang].sep + name);
      minus.disabled = qty[p.id] === 0;
      plus.disabled = qty[p.id] >= MAX_QTY;
      picker.appendChild(li);
    });
    if (active && activeId) {
      var again = picker.querySelector('[data-step="' + active + '"][data-id="' + activeId + '"]');
      if (again && !again.disabled) again.focus();
    }
  }

  function formatDate(v) {
    if (!v) return '';
    var parts = v.split('-');
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    return d.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  function chosen() {
    return PRODUCTS.filter(function (p) { return qty[p.id] > 0; });
  }

  function renderSlip() {
    if (!slipItems) return;
    var list = chosen();
    slipItems.innerHTML = '';
    list.forEach(function (p) {
      var li = document.createElement('li');
      var n = document.createElement('span');
      n.textContent = p[lang];
      var q = document.createElement('b');
      q.textContent = '× ' + qty[p.id];
      li.appendChild(n);
      li.appendChild(q);
      slipItems.appendChild(li);
    });
    slipEmpty.hidden = list.length > 0;
    var meta = [];
    if (nameInput && nameInput.value.trim()) meta.push(T[lang].forName + ' ' + nameInput.value.trim());
    if (dateInput && dateInput.value) meta.push(T[lang].pickup + T[lang].sep + formatDate(dateInput.value));
    slipMeta.textContent = meta.join(' · ');
  }

  function orderText() {
    var lines = [T[lang].header];
    if (nameInput.value.trim()) lines.push(T[lang].forName + ' ' + nameInput.value.trim());
    if (dateInput.value) lines.push(T[lang].pickup + T[lang].sep + formatDate(dateInput.value));
    chosen().forEach(function (p) { lines.push('- ' + p[lang] + ' × ' + qty[p.id]); });
    return lines.join('\n');
  }

  function wireOrder() {
    if (!picker) return;
    picker.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-step]');
      if (!b) return;
      var id = b.getAttribute('data-id');
      qty[id] = Math.max(0, Math.min(MAX_QTY, qty[id] + Number(b.getAttribute('data-step'))));
      renderPicker();
      renderSlip();
    });
    nameInput.addEventListener('input', renderSlip);
    dateInput.addEventListener('input', renderSlip);
    var t = new Date();
    t.setDate(t.getDate() + 1);
    dateInput.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');

    document.getElementById('copy-order').addEventListener('click', function () {
      if (!chosen().length) { copied.textContent = T[lang].empty; return; }
      var text = orderText();
      var done = function () { copied.textContent = T[lang].copied; };
      var fail = function () { copied.textContent = T[lang].copyFail; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else { fail(); }
    });
  }

  /* ---------- Apparition au défilement ---------- */
  function wireReveal() {
    var els = document.querySelectorAll('.section-head, .card--recipe, .board, .order__grid, .visit__text, .visit__map');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    els.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  document.querySelector('[data-lang-toggle]').addEventListener('click', function () {
    applyLang(lang === 'fr' ? 'en' : 'fr');
  });

  wireLinks();
  wireMenu();
  wireTabs();
  wireOrder();
  wireReveal();
  applyLang(lang);
})();
