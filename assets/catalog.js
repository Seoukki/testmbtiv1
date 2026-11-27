/* The Personality Archive — Ensiklopedia 16 tipe */
(function () {
  'use strict';
  var TPA = window.TPA;

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('catalog');
    if (!root) return;
    var letterNames = function (code) {
      return TPA.DIMENSIONS.map(function (d) {
        var L = code.indexOf(d.id[0]) > -1 ? d.id[0] : d.id[1];
        return d.poles[L].name;
      }).join(' · ');
    };

    root.innerHTML = Object.keys(TPA.GROUPS).map(function (g) {
      var G = TPA.GROUPS[g];
      var entries = TPA.TYPE_ORDER.filter(function (c) { return TPA.TYPES[c].group === g; }).map(function (c) {
        var t = TPA.TYPES[c];
        return '<article class="entry" id="' + c.toLowerCase() + '">' +
          '<div class="entry__art">' + TPA.art.plant(t.plant.kind) + '</div>' +
          '<div>' +
            '<span class="entry__no">No. ' + t.no + ' &middot; ' + letterNames(c) + '</span>' +
            '<h3><span class="entry__code">' + c + '</span><span class="entry__name">' + TPA.esc(t.name) + '</span></h3>' +
            '<span class="entry__latin">' + t.plant.latin + ' &mdash; &ldquo;' + TPA.esc(t.motto) + '&rdquo;</span>' +
            '<p>' + TPA.esc(t.summary) + '</p>' +
            '<a class="link-arrow" href="' + TPA.href('result', { type: c }) + '" aria-label="Baca profil lengkap ' + c + ', ' + TPA.esc(t.name) + '">Baca profil</a>' +
          '</div></article>';
      }).join('');
      return '<section class="group-block reveal" data-group="' + g + '" aria-labelledby="g-' + g + '">' +
        '<div class="group-block__head"><div><p class="kicker">' + G.cabinet + '</p><h2 id="g-' + g + '">Para <em>' + G.name + '</em></h2></div>' +
        '<p>' + G.text + '</p></div>' +
        '<div class="entries">' + entries + '</div></section>';
    }).join('');
    TPA.initReveal();

    var buttons = document.querySelectorAll('[data-filter]');
    function apply(f) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === f)); });
      root.querySelectorAll('.group-block').forEach(function (s) {
        s.hidden = f !== 'all' && s.getAttribute('data-group') !== f;
        s.classList.add('is-in');
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        apply(f);
        try { history.replaceState(null, '', f === 'all' ? location.pathname : location.pathname + '?kabinet=' + f); } catch (e) { /* ignore */ }
      });
    });
    var q = new URLSearchParams(location.search).get('kabinet');
    if (q && TPA.GROUPS[q]) apply(q);

    /* tautan langsung ke entri, mis. /personalities#infj */
    if (location.hash) {
      var el = document.getElementById(location.hash.slice(1).toLowerCase());
      if (el) { el.closest('.group-block').classList.add('is-in'); setTimeout(function () { el.scrollIntoView(); }, 50); }
    }
  });
})();
