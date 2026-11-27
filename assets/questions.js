/* ==========================================================================
   The Personality Archive — Bank pertanyaan
   48 pernyataan: 12 per dimensi, masing-masing seimbang 6 : 6 antara dua kutub.
   "key" adalah kutub yang didukung bila responden SETUJU dengan pernyataan.
   ========================================================================== */
(function () {
  'use strict';
  var TPA = (window.TPA = window.TPA || {});

  var BANK = {
    EI: [
      ['E', 'Setelah seharian bertemu banyak orang, saya justru merasa makin bersemangat.'],
      ['I', 'Saya butuh waktu sendiri untuk memulihkan tenaga, bahkan setelah acara yang menyenangkan.'],
      ['E', 'Saya sering baru memahami pikiran saya sendiri ketika sedang membicarakannya dengan orang lain.'],
      ['I', 'Dalam diskusi, saya lebih suka menimbang jawaban dengan matang sebelum mengucapkannya.'],
      ['E', 'Di ruangan yang penuh orang asing, saya cenderung memulai percakapan lebih dulu.'],
      ['I', 'Akhir pekan yang ideal bagi saya adalah akhir pekan yang tenang, tanpa banyak janji temu.'],
      ['E', 'Saya lebih produktif bekerja di ruang yang ramai dan hidup daripada di ruang yang sunyi.'],
      ['I', 'Saya lebih nyaman berbicara mendalam dengan satu orang daripada mengobrol ringan dalam kelompok besar.'],
      ['E', 'Saya senang berada di tengah kegiatan, misalnya memandu acara atau menggerakkan kelompok.'],
      ['I', 'Telepon yang datang tiba-tiba sering terasa mengganggu, meskipun dari orang yang saya sukai.'],
      ['E', 'Ketika punya kabar baik, dorongan pertama saya adalah segera menceritakannya kepada orang lain.'],
      ['I', 'Dunia batin saya jauh lebih ramai daripada yang terlihat oleh orang-orang di sekitar saya.']
    ],
    SN: [
      ['S', 'Saya lebih percaya pada pengalaman nyata daripada teori yang belum teruji.'],
      ['N', 'Saya sering menangkap pola atau makna tersembunyi di balik kejadian sehari-hari.'],
      ['S', 'Saat mempelajari hal baru, saya lebih suka contoh konkret dan langkah demi langkah.'],
      ['N', 'Pikiran saya mudah melompat dari satu gagasan ke kemungkinan-kemungkinan lain yang jauh.'],
      ['S', 'Saya cepat menyadari detail kecil, seperti perubahan tata letak ruangan atau angka yang keliru.'],
      ['N', 'Membayangkan bagaimana sesuatu bisa berubah di masa depan lebih menarik bagi saya daripada keadaannya sekarang.'],
      ['S', 'Saya lebih menyukai instruksi yang jelas dan spesifik daripada arahan longgar yang terbuka untuk ditafsirkan.'],
      ['N', 'Saya menikmati percakapan tentang hal-hal abstrak, seperti filsafat, simbol, atau pertanyaan "bagaimana jika".'],
      ['S', 'Saya cenderung menggambarkan sesuatu apa adanya, dengan fakta dan rincian yang tepat.'],
      ['N', 'Saya sering punya firasat tentang suatu hal sebelum bisa menjelaskan alasannya.'],
      ['S', 'Cara yang sudah terbukti berhasil biasanya lebih saya pilih daripada cara baru yang belum pasti.'],
      ['N', 'Saat membaca buku atau menonton film, saya lebih tertarik pada tema dan pesannya daripada alur kejadiannya.']
    ],
    TF: [
      ['T', 'Dalam mengambil keputusan, saya mengutamakan logika meskipun hasilnya mungkin tidak menyenangkan bagi sebagian orang.'],
      ['F', 'Saya mempertimbangkan perasaan orang lain sebelum menyampaikan pendapat yang tegas.'],
      ['T', 'Saya lebih menghargai kritik yang jujur dan lugas daripada pujian yang terlalu dijaga.'],
      ['F', 'Keharmonisan dalam kelompok sering lebih penting bagi saya daripada memenangkan perdebatan.'],
      ['T', 'Ketika teman bercerita tentang masalahnya, naluri pertama saya adalah mencarikan solusi.'],
      ['F', 'Saya mudah ikut merasakan suasana hati orang-orang di sekitar saya.'],
      ['T', 'Aturan yang adil semestinya berlaku sama bagi semua orang, tanpa pengecualian karena alasan pribadi.'],
      ['F', 'Bagi saya, keputusan yang baik adalah keputusan yang selaras dengan nilai-nilai yang saya yakini.'],
      ['T', 'Saya bisa menyisihkan perasaan pribadi ketika harus menilai pekerjaan orang yang saya sukai.'],
      ['F', 'Saya bisa kepikiran berhari-hari bila tanpa sengaja menyakiti perasaan seseorang.'],
      ['T', 'Dalam perdebatan, saya lebih fokus pada kuat-lemahnya argumen daripada siapa yang menyampaikannya.'],
      ['F', 'Saya lebih tergerak oleh kisah seseorang daripada oleh data statistik.']
    ],
    JP: [
      ['J', 'Saya merasa lebih tenang ketika rencana untuk esok hari sudah tersusun.'],
      ['P', 'Saya senang membiarkan pilihan tetap terbuka selama mungkin sebelum memutuskan.'],
      ['J', 'Saya biasanya menyelesaikan tugas jauh sebelum tenggat waktunya.'],
      ['P', 'Saya justru bekerja paling baik ketika tenggat sudah dekat dan tekanannya mulai terasa.'],
      ['J', 'Mencoret daftar tugas satu per satu memberi saya kepuasan tersendiri.'],
      ['P', 'Perubahan rencana yang mendadak lebih sering terasa menyegarkan daripada merepotkan.'],
      ['J', 'Ruang kerja yang rapi dan teratur membantu saya berpikir jernih.'],
      ['P', 'Saya sering memulai beberapa proyek sekaligus dan berpindah-pindah di antaranya.'],
      ['J', 'Saat bepergian, saya suka menyusun jadwal perjalanan secara rinci.'],
      ['P', 'Aturan dan prosedur yang kaku cenderung membuat saya merasa terkekang.'],
      ['J', 'Saya lebih suka cepat mengambil keputusan agar persoalan segera tuntas.'],
      ['P', 'Saya lebih suka mengikuti arus dan melihat ke mana hari akan membawa saya.']
    ]
  };

  /* Disusun bergiliran (E/I → S/N → T/F → J/P) agar tidak ada dimensi yang menumpuk. */
  var order = ['EI', 'SN', 'TF', 'JP'];
  var list = [];
  for (var i = 0; i < 12; i++) {
    for (var d = 0; d < order.length; d++) {
      var dim = order[(d + i) % 4];
      var item = BANK[dim][i];
      list.push({ id: dim.toLowerCase() + (i + 1), dim: dim, key: item[0], text: item[1] });
    }
  }

  TPA.QUESTIONS = list;

  /* Skala persetujuan lima titik: -2 … +2 */
  TPA.SCALE = [
    { value: -2, label: 'Sangat tidak setuju' },
    { value: -1, label: 'Tidak setuju' },
    { value: 0, label: 'Netral' },
    { value: 1, label: 'Setuju' },
    { value: 2, label: 'Sangat setuju' }
  ];

  /* ------------------------------------------------------------------
     Penilaian
     Setiap jawaban v ∈ {-2..2}. Bila kunci pernyataan adalah kutub pertama
     (E, S, T, J) skor dimensi bertambah v; bila kutub kedua, berkurang v.
     Skor mentah per dimensi berada di rentang −24 … +24.
     Persentase kutub pertama = 50 + (skor / 24) × 50.
     Bila tepat 50%, hasil condong ke kutub kedua (I, N, F, P).
     ------------------------------------------------------------------ */
  TPA.score = function (answers) {
    var raw = { EI: 0, SN: 0, TF: 0, JP: 0 }, max = { EI: 0, SN: 0, TF: 0, JP: 0 };
    list.forEach(function (q) {
      max[q.dim] += 2;
      var v = answers[q.id];
      if (typeof v !== 'number') return;
      raw[q.dim] += q.key === q.dim[0] ? v : -v;
    });
    var pct = {}, type = '';
    order.forEach(function (dim) {
      var first = Math.round(50 + (raw[dim] / max[dim]) * 50);
      first = Math.max(0, Math.min(100, first));
      pct[dim[0]] = first;
      pct[dim[1]] = 100 - first;
      type += first > 50 ? dim[0] : dim[1];
    });
    return { type: type, pct: pct, raw: raw };
  };
})();
