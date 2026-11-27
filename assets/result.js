/* The Personality Archive — Halaman hasil */
(function () {
  'use strict';
  var TPA = window.TPA;
  var esc = function (s) { return TPA.esc(s); };

  function strength(p) {
    if (p <= 55) return 'tipis';
    if (p <= 65) return 'ringan';
    if (p <= 80) return 'jelas';
    return 'sangat jelas';
  }

  function prefsHTML(t, saved) {
    if (!saved) {
      var letters = TPA.DIMENSIONS.map(function (d) {
        var L = t.code.indexOf(d.id[0]) > -1 ? d.id[0] : d.id[1];
        return '<span><b>' + L + '</b>' + d.poles[L].name + '</span>';
      }).join('');
      return '<div class="pref-letters">' + letters + '</div>' +
        '<div class="pref-empty"><p>Persentase preferensi bersifat pribadi, sehingga tidak ikut tersimpan di tautan yang dibagikan. ' +
        'Ikuti tes untuk melihat seberapa kuat kecenderungan Anda pada setiap dimensi.</p>' +
        '<p><a class="link-arrow" href="' + TPA.href('test') + '">Ikuti tes</a></p></div>';
    }
    return '<div class="prefs">' + TPA.DIMENSIONS.map(function (d) {
      var a = d.id[0], b = d.id[1], pa = saved.pct[a], pb = saved.pct[b];
      var dom = t.code.indexOf(a) > -1 ? a : b, dp = saved.pct[dom];
      var leftDom = dom === a;
      return '<div class="pref">' +
        '<div class="pref__head">' +
          '<span class="pref__pole' + (leftDom ? ' is-dominant' : '') + '"><b>' + a + '</b>' + d.poles[a].name + ' <span class="pref__pct">' + pa + '%</span></span>' +
          '<span class="pref__pole' + (!leftDom ? ' is-dominant' : '') + '"><span class="pref__pct">' + pb + '%</span> ' + d.poles[b].name + '<b>' + b + '</b></span>' +
        '</div>' +
        '<div class="pref__bar" role="img" aria-label="' + d.poles[a].name + ' ' + pa + ' persen, ' + d.poles[b].name + ' ' + pb + ' persen">' +
          '<span class="pref__fill pref__fill--' + (leftDom ? 'left' : 'right') + '" data-w="' + dp + '"></span><span class="pref__mid"></span>' +
        '</div>' +
        '<p class="pref__note">' + d.title + ': preferensi ' + strength(dp) + ' ke arah ' + d.poles[dom].name + '.</p>' +
      '</div>';
    }).join('') + '</div>';
  }

  function traits(list) {
    return list.map(function (s) { return '<li><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></li>'; }).join('');
  }

  function render(t, saved) {
    var g = TPA.GROUPS[t.group];
    var own = !!saved;
    var shareUrl = TPA.shareUrl(t.code);
    var date = own && saved.date ? TPA.formatDate(new Date(saved.date)) : null;

    var siblings = TPA.TYPE_ORDER.filter(function (c) { return TPA.TYPES[c].group === t.group && c !== t.code; });

    var chapters = [
      ['Gaya berpikir &amp; pengambilan keputusan', t.thinking],
      ['Hubungan sosial &amp; komunikasi', t.social],
      ['Lingkungan belajar &amp; bekerja', t.work],
      ['Menghadapi masalah', t.problem]
    ];

    return '' +
      '<div class="wrap"><div class="result-meta">' +
        '<span>Arsip No. ' + t.no + ' &middot; ' + g.cabinet + '</span>' +
        '<span>' + (own ? 'Diterbitkan ' + date : 'Salinan arsip publik') + '</span>' +
      '</div></div>' +

      '<section class="result-hero wrap" aria-labelledby="type-title">' +
        '<div class="result-hero__grid">' +
          '<div>' +
            '<p class="kicker">' + (own ? 'Tipe kepribadian Anda' : 'Profil tipe kepribadian') + '</p>' +
            '<p class="type-letters is-revealing" aria-hidden="true">' + t.code.split('').map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</p>' +
            '<h1 class="type-name" id="type-title"><span class="sr-only">' + t.code + ', </span>' + esc(t.name) + '</h1>' +
            '<span class="type-en">' + esc(t.en) + ' &middot; ' + g.name + '</span>' +
            '<p class="type-motto">' + esc(t.motto) + '</p>' +
            '<p class="lead type-summary">' + esc(t.summary) + '</p>' +
            (own ? '' :
              '<div class="notice"><div><span class="label">Berkas yang dibagikan</span><p>Anda sedang membaca profil ' + t.code + '. Ingin tahu tipe Anda sendiri?</p></div>' +
              '<a class="btn btn--primary" href="' + TPA.href('test') + '">Ikuti Tes</a></div>') +
          '</div>' +
          '<figure class="plate result-hero__plate">' + TPA.plateHTML(t) + '</figure>' +
        '</div>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap" aria-label="Profil">' +
        '<div class="chapter reveal" style="border-top:0;padding-top:0">' +
          '<div class="chapter__label"><span class="numeral" aria-hidden="true">i.</span><h2>Potret singkat</h2></div>' +
          '<div class="profile">' +
            '<div class="profile__text">' + t.intro.map(function (p, i) { return '<p' + (i === 0 ? ' class="dropcap"' : '') + '>' + esc(p) + '</p>'; }).join('') + '</div>' +
            '<figure class="profile__quote"><blockquote>' + esc(t.quote) + '</blockquote><figcaption>Dari arsip ' + t.code + '</figcaption></figure>' +
          '</div>' +
        '</div>' +
        '<div class="chapter reveal">' +
          '<div class="chapter__label"><span class="numeral" aria-hidden="true">ii.</span><h2>Peta preferensi</h2></div>' +
          '<div>' + prefsHTML(t, saved) + '</div>' +
        '</div>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap duo reveal" aria-label="Kekuatan dan tantangan">' +
        '<div><h3>Kekuatan <small>Yang tumbuh subur</small></h3><ol class="traits">' + traits(t.strengths) + '</ol></div>' +
        '<div><h3>Tantangan <small>Yang perlu dirawat</small></h3><ol class="traits traits--challenge">' + traits(t.challenges) + '</ol></div>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap" aria-label="Uraian">' +
        chapters.map(function (c, i) {
          return '<div class="chapter reveal"' + (i === 0 ? ' style="border-top:0;padding-top:0"' : '') + '>' +
            '<div class="chapter__label"><span class="numeral" aria-hidden="true">' + TPA.roman(i + 1) + '.</span><h2>' + c[0] + '</h2></div>' +
            '<div class="chapter__body"><p>' + esc(c[1]) + '</p></div></div>';
        }).join('') +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap advice reveal" aria-label="Catatan dari arsip">' +
        '<p class="kicker kicker--center">Catatan dari arsip</p>' +
        '<p>' + esc(t.advice) + '</p>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap" aria-labelledby="share-title">' +
        '<div class="share">' +
          '<div>' +
            '<p class="kicker">Salinan untuk diedarkan</p>' +
            '<h2 id="share-title">Bagikan <em>berkas ini.</em></h2>' +
            '<p class="muted">Kirim tautan profil ' + t.code + ' atau simpan kartu arsipnya sebagai gambar.</p>' +
            '<div class="share__actions">' +
              '<button class="btn btn--primary" type="button" id="share-native">Bagikan Hasil</button>' +
              '<button class="btn" type="button" id="share-copy">Salin Tautan</button>' +
              '<button class="btn" type="button" id="share-card">Lihat Kartu</button>' +
              '<button class="btn" type="button" id="share-download">Unduh Gambar</button>' +
            '</div>' +
            '<div class="share__url"><label class="sr-only" for="share-url">Tautan hasil</label>' +
              '<input id="share-url" type="text" readonly value="' + esc(shareUrl) + '"><button type="button" id="share-url-copy">Salin</button></div>' +
            '<p class="share__privacy">Yang dibagikan hanya tipe kepribadian. Jawaban dan persentase Anda tetap tersimpan di perangkat ini saja.</p>' +
          '</div>' +
          '<figure class="share__preview"><img id="card-preview" alt="Kartu arsip ' + t.code + ' sedang disiapkan" width="1080" height="1350" decoding="async">' +
            '<figcaption>Pratinjau kartu &middot; 2160 &times; 2700 px</figcaption></figure>' +
        '</div>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap next-reading reveal" aria-labelledby="next-title">' +
        '<div><p class="kicker">Bacaan berikutnya</p><h2 id="next-title" style="font-size:clamp(1.8rem,4vw,2.4rem)">Dari ' + g.cabinet + '</h2>' +
          '<p class="muted" style="margin-top:.8rem">' + esc(g.text) + '</p>' +
          '<p><a class="link-arrow" href="' + TPA.href('personalities') + '">Seluruh 16 tipe</a></p>' +
          '<p><a class="link-arrow" href="' + TPA.href('test') + '">' + (own ? 'Ulangi tes' : 'Ikuti tes') + '</a></p></div>' +
        '<ul class="next-reading__list">' + siblings.map(function (c) {
          var s = TPA.TYPES[c];
          return '<li><a href="' + TPA.href('result', { type: c }) + '">' + TPA.art.plant(s.plant.kind) +
            '<span><b>' + c + '</b><i>' + esc(s.name) + '</i></span></a></li>';
        }).join('') + '</ul>' +
      '</section>';
  }

  function emptyState(invalid) {
    return '<div class="wrap empty-state">' +
      '<p class="kicker kicker--center">' + (invalid ? 'Berkas tidak dikenali' : 'Laci masih kosong') + '</p>' +
      '<h1>' + (invalid ? 'Arsip ini <em>tidak ditemukan.</em>' : 'Belum ada berkas <em>atas nama Anda.</em>') + '</h1>' +
      '<p class="muted">' + (invalid
        ? 'Kode tipe pada tautan tidak valid. Tipe yang tersedia terdiri dari empat huruf, misalnya INFJ atau ESTP.'
        : 'Ikuti tes untuk menyusun profil Anda, atau jelajahi ensiklopedia enam belas tipe.') + '</p>' +
      '<div class="hero__actions"><a class="btn btn--primary" href="' + TPA.href('test') + '">Mulai Tes</a>' +
      '<a class="link-arrow" href="' + TPA.href('personalities') + '">Jelajahi 16 tipe</a></div></div>';
  }

  function setMeta(t) {
    var title = t.code + ' · ' + t.name + ' · The Personality Archive';
    document.title = title;
    var set = function (sel, val) { var el = document.querySelector(sel); if (el) el.setAttribute('content', val); };
    set('meta[name="description"]', t.code + ' (' + t.name + '): ' + t.summary);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', t.summary);
  }

  function bindShare(t, own) {
    var url = TPA.shareUrl(t.code);
    var text = own
      ? 'Tipe kepribadian saya ' + t.code + ', ' + t.name + '. "' + t.quote + '"'
      : 'Profil ' + t.code + ', ' + t.name + ', dari The Personality Archive.';

    function copyLink() {
      return TPA.copy(url).then(function (ok) {
        TPA.toast(ok ? 'Tautan disalin ke papan klip.' : 'Gagal menyalin. Salin tautan secara manual dari kolom di bawah.');
        if (!ok) { var inp = document.getElementById('share-url'); inp.focus(); inp.select(); }
      });
    }

    document.getElementById('share-native').addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: t.code + ' · ' + t.name, text: text, url: url }).catch(function (e) {
          if (e && e.name !== 'AbortError') copyLink();
        });
      } else {
        copyLink();
      }
    });
    document.getElementById('share-copy').addEventListener('click', copyLink);
    document.getElementById('share-url-copy').addEventListener('click', copyLink);
    document.getElementById('share-url').addEventListener('focus', function () { this.select(); });

    function download() {
      TPA.shareCard.get(t).then(function (c) {
        var a = document.createElement('a');
        a.href = c.url; a.download = TPA.shareCard.filename(t);
        document.body.appendChild(a); a.click(); a.remove();
        TPA.toast('Kartu arsip sedang diunduh.');
      }).catch(function () { TPA.toast('Maaf, kartu belum bisa dibuat di browser ini.'); });
    }
    function shareImage() {
      TPA.shareCard.get(t).then(function (c) {
        var file = new File([c.blob], TPA.shareCard.filename(t), { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: t.code + ' · ' + t.name, text: text + ' ' + url }).catch(function () {});
        }
        TPA.toast('Berbagi gambar tidak didukung di sini. Kartu diunduh sebagai gantinya.');
        download();
      });
    }

    document.getElementById('share-download').addEventListener('click', download);
    document.getElementById('card-download').addEventListener('click', download);
    document.getElementById('card-share').addEventListener('click', shareImage);

    var dialog = document.getElementById('card-dialog');
    var dImg = document.getElementById('card-dialog-img');
    dImg.alt = 'Kartu arsip ' + t.code + ', ' + t.name;
    document.getElementById('share-card').addEventListener('click', function () {
      TPA.shareCard.get(t).then(function (c) {
        dImg.src = c.url;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else { window.open(c.url, '_blank'); }
      }).catch(function () { TPA.toast('Maaf, kartu belum bisa dibuat di browser ini.'); });
    });
    document.getElementById('card-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

    /* pratinjau kartu dibuat saat bagian berbagi mendekati layar */
    var preview = document.getElementById('card-preview');
    var make = function () {
      TPA.shareCard.get(t).then(function (c) { preview.src = c.url; preview.alt = 'Kartu arsip ' + t.code + ', ' + t.name; })
        .catch(function () { preview.alt = 'Pratinjau kartu tidak tersedia'; });
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { make(); io.disconnect(); } }, { rootMargin: '400px' });
      io.observe(preview);
    } else make();
  }

  function animateBars() {
    var fills = document.querySelectorAll('.pref__fill');
    if (!fills.length) return;
    var run = function () { fills.forEach(function (f) { f.style.width = 'calc(' + f.getAttribute('data-w') + '% - 4px)'; }); };
    if (!('IntersectionObserver' in window) || TPA.reducedMotion()) return run();
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(fills[0].closest('.prefs'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('result-app');
    var params = new URLSearchParams(location.search);
    var raw = params.get('type');
    var saved = TPA.local.get('tpa.result');
    var t = TPA.getType(raw || (saved && saved.type));

    if (!t) {
      app.innerHTML = emptyState(!!raw);
      return;
    }
    /* normalisasi URL agar selalu ?type=XXXX */
    if (!raw || raw !== t.code) {
      try { history.replaceState(null, '', TPA.href('result', { type: t.code })); } catch (e) { /* ignore */ }
    }

    var own = saved && saved.type === t.code && saved.pct ? saved : null;
    setMeta(t);
    app.innerHTML = render(t, own);
    TPA.initReveal();
    animateBars();
    bindShare(t, !!own);
  });
})();
