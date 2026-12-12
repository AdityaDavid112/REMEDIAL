(function () {
  'use strict';

  var P = window.PENGATURAN || {};
  var BANK = window.BANK_SOAL || {};
  var SISWA = window.DAFTAR_SISWA || {};
  var KUNCI = {
    aktif: 'remedial-psas:aktif',
    selesai: 'remedial-psas:selesai',
    antrean: 'remedial-psas:antrean',
    tema: 'remedial-psas:tema'
  };
  var URUTAN_JENIS = ['pg', 'bs', 'cocok', 'jodoh'];
  var NAMA_JENIS = { pg: 'Pilihan ganda', bs: 'Benar–salah', cocok: 'Mencocokkan', jodoh: 'Menjodohkan' };
  var PETUNJUK = {
    pg: 'Pilih satu jawaban yang paling tepat.',
    bs: 'Tentukan Benar atau Salah untuk setiap pernyataan.',
    cocok: 'Pilih kategori yang sesuai untuk setiap item.',
    jodoh: 'Pilih huruf pasangan dari daftar jawaban untuk setiap pernyataan. Satu huruf hanya dipakai sekali, dan ada satu huruf yang tidak dipakai.'
  };
  var HURUF = 'ABCDEFGHIJ';
  var WARNA_KELAS = { X: 'biru', XI: 'teal', XII: 'oranye' };

  var app = document.getElementById('app');
  var modalRoot = document.getElementById('modal-root');
  var toastEl = document.getElementById('toast');

  var S = null;              // pengerjaan yang sedang berjalan
  var form = { jenjang: null, nama: '', rombel: '' };
  var detak = null;
  var sedangPergi = false;
  var layarPenuhAktif = false;
  var mengirim = false;
  var galatKirim = '';
  var toastTimer = null;

  // ---------- Ikon ----------
  function svg(d, ukuran) {
    ukuran = ukuran || 20;
    return '<svg width="' + ukuran + '" height="' + ukuran + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }
  var IKON = {
    plus: svg('<path d="M12 5v14M5 12h14"/>', 22),
    centang: svg('<path d="M5 12l5 5L20 7"/>', 16),
    centangBesar: svg('<path d="M5 12l5 5L20 7"/>', 32),
    jam: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>', 18),
    bulan: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
    matahari: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    kiri: svg('<path d="M15 18l-6-6 6-6"/>'),
    kanan: svg('<path d="M9 18l6-6-6-6"/>'),
    bendera: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', 18),
    kisi: svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', 18),
    x: svg('<path d="M18 6L6 18M6 6l12 12"/>'),
    awas: svg('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>', 28),
    jamBesar: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>', 32),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>', 32),
    infoKecil: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>', 18),
    perisai: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>', 18),
    mulai: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 18),
    kirim: svg('<path d="M4 12l16-8-6 16-2-7-8-1z"/>', 18)
  };

  // ---------- Utilitas ----------
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function baca(k, bawaan) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : bawaan; } catch (e) { return bawaan; }
  }
  function tulis(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* penyimpanan penuh atau diblokir */ } }
  function hapus(k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } }
  function rentang(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function acak(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function rapikanNama(n) { return String(n || '').trim().replace(/\s+/g, ' '); }
  function kunciSiswa(nama, rombel) { return rapikanNama(nama).toLowerCase() + '|' + rombel; }
  function formatWaktu(detik) {
    detik = Math.max(0, Math.ceil(detik));
    var j = Math.floor(detik / 3600), m = Math.floor((detik % 3600) / 60), d = detik % 60;
    return [j, m, d].map(function (x) { return (x < 10 ? '0' : '') + x; }).join(':');
  }
  function formatDurasi(detik) {
    detik = Math.max(0, Math.round(detik));
    var j = Math.floor(detik / 3600), m = Math.floor((detik % 3600) / 60), d = detik % 60;
    return (j ? j + ' jam ' : '') + m + ' menit ' + d + ' detik';
  }
  function formatTanggal(ts) {
    try { return new Date(ts).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }); }
    catch (e) { return new Date(ts).toLocaleString(); }
  }
  function angka(x) { return (Math.round(x * 10) / 10).toLocaleString('id-ID'); }
  function teksDurasiUjian() {
    var m = P.durasiMenit;
    if (m % 60 === 0) return (m / 60) + ' jam';
    return m + ' menit';
  }

  // ---------- Tema ----------
  function tombolTema() {
    var gelap = document.documentElement.getAttribute('data-tema') === 'gelap';
    return '<button type="button" class="tombol-ikon" data-aksi="tema" aria-label="' +
      (gelap ? 'Ganti ke mode terang' : 'Ganti ke mode gelap') + '">' + (gelap ? IKON.matahari : IKON.bulan) + '</button>';
  }
  function gantiTema() {
    var baru = document.documentElement.getAttribute('data-tema') === 'gelap' ? 'terang' : 'gelap';
    document.documentElement.setAttribute('data-tema', baru);
    try { localStorage.setItem(KUNCI.tema, baru); } catch (e) { /* abaikan */ }
    document.querySelectorAll('[data-aksi="tema"]').forEach(function (b) { b.outerHTML = tombolTema(); });
  }

  // ---------- Modal & toast ----------
  function bukaModal(html, opsi) {
    opsi = opsi || {};
    modalRoot.innerHTML = '<div class="latar"' + (opsi.wajib ? ' data-wajib="1"' : ' data-aksi="tutup-latar"') + '>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="judul-modal">' + html + '</div></div>';
    var fokus = modalRoot.querySelector('[data-fokus]') || modalRoot.querySelector('button');
    if (fokus) fokus.focus();
  }
  function tutupModal() { modalRoot.innerHTML = ''; }
  function modalTerbuka() { return !!modalRoot.firstChild; }
  function toast(pesan) {
    toastEl.textContent = pesan;
    toastEl.classList.add('tampil');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('tampil'); }, 4500);
  }

  // ---------- Beranda ----------
  function kepalaUmum() {
    return '<header class="kepala"><div class="kepala-isi">' +
      '<div class="merek"><span class="merek-logo">' + IKON.plus + '</span><div>' +
      '<div class="merek-nama">' + esc(P.namaUjian) + '</div>' +
      '<div class="merek-sub">' + esc(P.namaSekolah) + ' · Tahun Ajaran ' + esc(P.tahunAjaran) + '</div>' +
      '</div></div>' + tombolTema() + '</div></header>';
  }

  function jumlahSoal(kelas) { return BANK[kelas] ? BANK[kelas].soal.length : 25; }

  // Nama dipilih dari daftar siswa kelas tersebut. Jika kelas tidak punya daftar, siswa menulis nama.
  function isianNama() {
    var daftar = form.rombel ? SISWA[form.rombel] : null;
    if (form.rombel && !(daftar && daftar.length)) {
      return '<input class="isian" id="isian-nama" name="nama" type="text" autocomplete="name" maxlength="80" value="' + esc(form.nama) + '" placeholder="Tulis nama lengkap sesuai absen">';
    }
    var opsi = '<option value="">' + (form.rombel ? 'Pilih namamu' : 'Pilih kelas terlebih dahulu') + '</option>';
    if (daftar) {
      opsi += daftar.map(function (n) {
        return '<option value="' + esc(n) + '"' + (form.nama === n ? ' selected' : '') + '>' + esc(n) + '</option>';
      }).join('');
    }
    return '<select class="isian" id="isian-nama" name="nama"' + (form.rombel ? '' : ' disabled') + '>' + opsi + '</select>';
  }
  function perbaruiIsianNama() {
    var lama = document.getElementById('isian-nama');
    if (!lama) return;
    var wadah = document.createElement('div');
    wadah.innerHTML = isianNama();
    lama.parentNode.replaceChild(wadah.firstChild, lama);
  }

  function tampilBeranda() {
    hentikanDetak();
    document.body.classList.remove('mode-ujian');
    var daftarKelas = Object.keys(BANK);
    var kartu = daftarKelas.map(function (k) {
      var b = BANK[k];
      var dipilih = form.jenjang === k;
      return '<button type="button" class="kartu-kelas warna-' + (WARNA_KELAS[k] || 'teal') + (dipilih ? ' dipilih' : '') +
        '" data-aksi="pilih-jenjang" data-kelas="' + esc(k) + '" aria-pressed="' + dipilih + '">' +
        '<span class="kartu-atas"><span class="kartu-kode">' + esc(k) + '</span><span class="kartu-centang">' + IKON.centang + '</span></span>' +
        '<span class="kartu-mapel">' + esc(b.mapel) + '</span>' +
        '<span class="kartu-topik">' + esc(b.topik || '') + '</span></button>';
    }).join('');

    var opsiRombel = '<option value="">' + (form.jenjang ? 'Pilih kelas' : 'Pilih jenjang terlebih dahulu') + '</option>';
    if (form.jenjang) {
      opsiRombel += P.rombel.map(function (r) {
        var v = form.jenjang + ' ' + r;
        return '<option value="' + esc(v) + '"' + (form.rombel === v ? ' selected' : '') + '>' + esc(v) + '</option>';
      }).join('');
    }

    var isiForm = P.remedialDibuka === false
      ? '<div class="pemberitahuan">' + IKON.infoKecil + '<span>' + esc(P.pesanDitutup) + '</span></div>'
      : !P.urlServer
      ? '<div class="pemberitahuan">' + IKON.infoKecil + '<span>Server penilaian belum dipasang, jadi remedial belum bisa dikerjakan. Guru perlu mengisi <b>urlServer</b> di file assets/config.js (lihat README).</span></div>'
      : '<form class="kartu-form" id="form-mulai" novalidate>' +
        '<div><div class="langkah">Langkah 2 dari 2</div><h2>Data siswa</h2></div>' +
        '<div class="kolom"><label for="isian-rombel">Kelas</label>' +
        '<select class="isian" id="isian-rombel" name="rombel"' + (form.jenjang ? '' : ' disabled') + '>' + opsiRombel + '</select>' +
        '<span class="galat" id="galat-rombel" hidden></span></div>' +
        '<div class="kolom"><label for="isian-nama">Nama lengkap</label>' + isianNama() +
        '<span class="galat" id="galat-nama" hidden></span></div>' +
        '<span class="galat" id="galat-jenjang" hidden></span>' +
        '<button type="submit" class="tombol tombol-utama tombol-besar lebar">Mulai mengerjakan ' + IKON.mulai + '</button>' +
        '<p class="bantuan">Waktu mulai berjalan setelah kamu menekan tombol ini dan mengonfirmasi.</p>' +
        '</form>';

    app.innerHTML = kepalaUmum() +
      '<main class="halaman"><div class="beranda">' +
      '<section class="beranda-utama">' +
      '<div><div class="langkah">Langkah 1 dari 2</div>' +
      '<h1 class="judul-besar">Pilih jenjang kelasmu</h1>' +
      '<p class="deskripsi">Setiap jenjang memiliki satu mata pelajaran remedial. Soal langsung dikerjakan tanpa materi atau latihan.</p></div>' +
      '<div class="grid-kelas">' + kartu + '</div>' +
      '<dl class="info-ujian">' +
      '<div><dt>Jumlah soal</dt><dd>' + (form.jenjang ? jumlahSoal(form.jenjang) : 25) + ' soal</dd></div>' +
      '<div><dt>Waktu</dt><dd>' + esc(teksDurasiUjian()) + '</dd></div>' +
      '<div><dt>KKM</dt><dd>' + esc(P.kkm) + '</dd></div>' +
      '<div><dt>Jenis soal</dt><dd>Pilihan ganda · Benar–salah · Mencocokkan · Menjodohkan</dd></div>' +
      '</dl>' +
      '<div class="aturan"><h2>' + IKON.perisai + 'Aturan pengerjaan</h2><ul>' +
      '<li>Waktu pengerjaan ' + esc(teksDurasiUjian()) + '. Jawaban dikumpulkan otomatis saat waktu habis.</li>' +
      '<li>Jangan pindah tab, membuka aplikasi lain, atau keluar dari layar penuh. Setiap kali terjadi akan muncul peringatan dan <b>dicatat untuk guru</b>.</li>' +
      '<li>Jawaban tersimpan otomatis. Jika halaman tidak sengaja tertutup, buka kembali website ini di perangkat yang sama.</li>' +
      (P.satuKaliPengerjaan ? '<li>Remedial hanya dapat dikerjakan satu kali.</li>' : '') +
      '</ul></div>' +
      '</section>' +
      '<aside class="beranda-samping">' + isiForm + '</aside>' +
      '</div></main>';
  }

  function tampilGalat(id, pesan) {
    var el = document.getElementById(id);
    if (!el) return;
    if (pesan) { el.textContent = pesan; el.hidden = false; } else { el.textContent = ''; el.hidden = true; }
  }

  function kirimForm() {
    form.nama = rapikanNama(document.getElementById('isian-nama').value);
    var sel = document.getElementById('isian-rombel');
    form.rombel = sel ? sel.value : '';
    var ok = true;
    tampilGalat('galat-jenjang', form.jenjang ? '' : 'Pilih jenjang kelas terlebih dahulu (X, XI, atau XII).');
    if (!form.jenjang) ok = false;
    if (form.jenjang && !form.rombel) { tampilGalat('galat-rombel', 'Pilih kelasmu.'); ok = false; } else tampilGalat('galat-rombel', '');
    var pakaiDaftar = document.getElementById('isian-nama').tagName === 'SELECT';
    if (form.rombel && (pakaiDaftar ? !form.nama : form.nama.length < 3)) {
      tampilGalat('galat-nama', pakaiDaftar ? 'Pilih namamu dari daftar.' : 'Tulis nama lengkap (minimal 3 huruf).'); ok = false;
    } else tampilGalat('galat-nama', '');
    if (!ok) return;

    var sudah = baca(KUNCI.selesai, {})[kunciSiswa(form.nama, form.rombel)];
    if (sudah && P.satuKaliPengerjaan) { tampilSudah(sudah, true); return; }
    if (!P.satuKaliPengerjaan) { tanyaMulai(); return; }

    var tombol = document.querySelector('#form-mulai button[type=submit]');
    var isiTombol = tombol.innerHTML;
    tombol.disabled = true;
    tombol.textContent = 'Memeriksa data…';
    var pulihkan = function () { tombol.disabled = false; tombol.innerHTML = isiTombol; };
    panggilServer({ aksi: 'cek', nama: form.nama, kelas: form.rombel }, 12000).then(function (r) {
      pulihkan();
      if (r && r.ok && r.sudah) tampilSudah({ nama: form.nama, rombel: form.rombel, nilai: r.nilai, selesai: r.waktu, status: 'dinilai' }, false);
      else tanyaMulai();
    }, function () {
      // Server tidak terjangkau: tetap boleh mulai. Jawaban dikirim saat internet kembali.
      pulihkan();
      tanyaMulai();
    });
  }

  function tampilSudah(h, adaDiPerangkat) {
    var keterangan = h.status === 'menunggu'
      ? 'sudah mengumpulkan remedial ini pada ' + esc(formatTanggal(h.selesai)) + ', tetapi jawabannya belum selesai dinilai.'
      : 'sudah mengerjakan remedial ini pada ' + esc(formatTanggal(h.selesai)) + (h.nilai !== undefined && h.nilai !== '' ? ' dengan nilai <b>' + esc(h.nilai) + '</b>' : '') + '.';
    bukaModal('<div class="modal-ikon">' + IKON.infoKecil + '</div>' +
      '<h2 id="judul-modal">Remedial sudah dikerjakan</h2>' +
      '<p><b>' + esc(h.nama) + '</b> (' + esc(h.rombel) + ') ' + keterangan + '</p>' +
      (adaDiPerangkat ? '' : '<p class="bantuan">Jika ini keliru, hubungi guru mata pelajaran.</p>') +
      '<div class="modal-aksi"><button type="button" class="tombol tombol-garis" data-aksi="tutup-modal"' + (adaDiPerangkat ? '' : ' data-fokus') + '>Tutup</button>' +
      (adaDiPerangkat ? '<button type="button" class="tombol tombol-utama" data-aksi="lihat-hasil" data-kunci="' + esc(kunciSiswa(h.nama, h.rombel)) + '" data-fokus>Lihat hasil</button>' : '') +
      '</div>');
  }

  function tanyaMulai() {
    var b = BANK[form.jenjang];
    bukaModal('<div class="modal-ikon">' + IKON.jam + '</div>' +
      '<h2 id="judul-modal">Siap mulai?</h2>' +
      '<p><b>' + esc(form.nama) + '</b> · ' + esc(form.rombel) + '<br>' + esc(b.mapel) + '</p>' +
      '<p>Waktu <b>' + esc(teksDurasiUjian()) + '</b> akan mulai berjalan dan tidak bisa dihentikan. Pastikan baterai dan internet cukup, lalu jangan tinggalkan halaman ujian.</p>' +
      '<div class="modal-aksi"><button type="button" class="tombol tombol-garis" data-aksi="tutup-modal">Batal</button>' +
      '<button type="button" class="tombol tombol-utama" data-aksi="mulai-ujian" data-fokus>Mulai sekarang</button></div>');
  }

  // ---------- Ujian ----------
  function simpanS() { if (S) tulis(KUNCI.aktif, S); }

  function mulaiUjian() {
    var kelas = form.jenjang;
    var b = BANK[kelas];
    var urutan = [];
    URUTAN_JENIS.forEach(function (j) {
      var idx = [];
      b.soal.forEach(function (s, i) { if (s.jenis === j) idx.push(i); });
      urutan = urutan.concat(acak(idx));
    });
    var susunan = {};
    b.soal.forEach(function (s, i) {
      var n = s.jenis === 'pg' ? s.pilihan.length : s.jenis === 'bs' ? s.pernyataan.length : s.jenis === 'cocok' ? s.item.length : s.kanan.length;
      susunan[i] = acak(rentang(n));
    });
    var sekarang = Date.now();
    S = {
      versi: 1,
      id: sekarang.toString(36) + Math.random().toString(36).slice(2, 8),
      kelas: kelas, mapel: b.mapel, nama: form.nama, rombel: form.rombel,
      mulai: sekarang, berakhir: sekarang + P.durasiMenit * 60000,
      urutan: urutan, susunan: susunan, jawaban: {}, ragu: {}, posisi: 0,
      pelanggaran: [], muatUlang: 0, sudahPeringatanWaktu: false
    };
    simpanS();
    tutupModal();
    masukLayarPenuh();
    tampilUjian();
  }

  function tampilUjian() {
    document.body.classList.add('mode-ujian');
    var b = BANK[S.kelas];
    app.innerHTML =
      '<header class="kepala"><div class="kepala-isi">' +
      '<div class="ujian-identitas"><div class="ujian-mapel">' + esc(b.mapel) + ' · Kelas ' + esc(S.kelas) + '</div>' +
      '<div class="ujian-siswa">' + esc(S.nama) + ' · ' + esc(S.rombel) + '</div></div>' +
      '<div class="kepala-kanan"><div class="pewaktu" id="pewaktu" role="timer" aria-label="Sisa waktu">' + IKON.jam + '<span id="pewaktu-teks">' + formatWaktu((S.berakhir - Date.now()) / 1000) + '</span></div>' + tombolTema() + '</div>' +
      '</div></header>' +
      '<main class="ujian">' +
      '<section class="kartu-soal" id="kartu-soal" aria-label="Soal"></section>' +
      '<aside class="panel-nomor" id="panel-nomor" aria-label="Daftar nomor soal"></aside>' +
      '</main>' +
      '<div class="latar-panel" id="latar-panel" data-aksi="tutup-nomor"></div>';
    renderSoal();
    renderPanel();
    mulaiDetak();
  }

  function adalahKode(t) { return /<-|Deklarasi:|Judul:|\bTHEN\b/.test(t); }
  function renderStimulus(t) {
    if (adalahKode(t)) return '<pre class="stimulus kode">' + esc(t) + '</pre>';
    return '<div class="stimulus">' + t.split('\n').map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>';
  }

  function renderPG(s, idx, jw) {
    return '<div class="daftar-opsi" role="radiogroup" aria-label="Pilihan jawaban">' +
      S.susunan[idx].map(function (asli, pos) {
        var pilih = jw === asli;
        return '<button type="button" class="opsi' + (pilih ? ' terpilih' : '') + '" role="radio" aria-checked="' + pilih +
          '" data-aksi="jawab-pg" data-nilai="' + asli + '"><span class="opsi-huruf">' + HURUF[pos] + '</span>' +
          '<span class="opsi-teks">' + esc(s.pilihan[asli]) + '</span></button>';
      }).join('') + '</div>';
  }

  function renderBS(s, idx, jw) {
    jw = jw || {};
    return '<div class="tabel-bs">' + S.susunan[idx].map(function (asli, pos) {
      var v = jw[asli];
      function pil(nilai, label) {
        var aktif = v === (nilai === 1);
        return '<button type="button" class="pil' + (aktif ? ' terpilih' : '') + '" role="radio" aria-checked="' + aktif +
          '" data-aksi="jawab-bs" data-bagian="' + asli + '" data-nilai="' + nilai + '">' + label + '</button>';
      }
      return '<div class="baris-bs"><div class="bs-no">' + (pos + 1) + '</div>' +
        '<div class="bs-teks">' + esc(s.pernyataan[asli]) + '</div>' +
        '<div class="bs-pilih" role="radiogroup" aria-label="Pernyataan ' + (pos + 1) + '">' + pil(1, 'Benar') + pil(0, 'Salah') + '</div></div>';
    }).join('') + '</div>';
  }

  function renderCocok(s, idx, jw) {
    jw = jw || {};
    return '<div class="daftar-cocok">' + S.susunan[idx].map(function (asli, pos) {
      var v = jw[asli];
      return '<div class="baris-cocok' + (v !== undefined ? ' terisi' : '') + '">' +
        '<div class="cocok-teks">' + (pos + 1) + '. ' + esc(s.item[asli]) + '</div>' +
        '<div class="cocok-pilih" role="radiogroup" aria-label="Kategori untuk item ' + (pos + 1) + '">' +
        s.kategori.map(function (k, ki) {
          var aktif = v === ki;
          return '<button type="button" class="pil' + (aktif ? ' terpilih' : '') + '" role="radio" aria-checked="' + aktif +
            '" data-aksi="jawab-cocok" data-bagian="' + asli + '" data-nilai="' + ki + '">' + esc(k) + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
  }

  function renderJodoh(s, idx, jw) {
    jw = jw || {};
    var urut = S.susunan[idx];
    var terpakai = {};
    Object.keys(jw).forEach(function (k) { terpakai[jw[k]] = true; });
    var kiri = s.kiri.map(function (it, j) {
      var v = jw[j];
      return '<div class="baris-jodoh' + (v !== undefined ? ' terisi' : '') + '">' +
        '<div class="jodoh-teks"><span>' + (j + 1) + '.</span><span>' + esc(it) + '</span></div>' +
        '<div class="jodoh-pilih" role="radiogroup" aria-label="Pasangan untuk nomor ' + (j + 1) + '">' +
        urut.map(function (asli, pos) {
          var aktif = v === asli;
          return '<button type="button" class="pil' + (aktif ? ' terpilih' : '') + '" role="radio" aria-checked="' + aktif +
            '" aria-label="Pasangkan nomor ' + (j + 1) + ' dengan ' + HURUF[pos] + '" data-aksi="jawab-jodoh" data-bagian="' + j + '" data-nilai="' + asli + '">' + HURUF[pos] + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    var kanan = urut.map(function (asli, pos) {
      return '<li class="' + (terpakai[asli] ? 'terpakai' : '') + '"><span class="opsi-huruf">' + HURUF[pos] + '</span><span>' + esc(s.kanan[asli]) + '</span></li>';
    }).join('');
    return '<div class="jodoh"><div class="jodoh-kiri"><div class="jodoh-judul">Pernyataan</div>' + kiri + '</div>' +
      '<div class="jodoh-kanan-bungkus"><div class="jodoh-judul">Pilihan jawaban</div><ul class="jodoh-kanan">' + kanan + '</ul></div></div>';
  }

  function renderSoal(fokus) {
    var kartu = document.getElementById('kartu-soal');
    if (!kartu) return;
    var b = BANK[S.kelas];
    var idx = S.urutan[S.posisi];
    var s = b.soal[idx];
    var jw = S.jawaban[idx];
    var isi = s.jenis === 'pg' ? renderPG(s, idx, jw) : s.jenis === 'bs' ? renderBS(s, idx, jw) : s.jenis === 'cocok' ? renderCocok(s, idx, jw) : renderJodoh(s, idx, jw);
    var ragu = !!S.ragu[idx];
    var terakhir = S.posisi === S.urutan.length - 1;
    kartu.innerHTML =
      '<div class="soal-kepala"><div class="soal-nomor">Soal ' + (S.posisi + 1) + ' <span>dari ' + S.urutan.length + '</span></div>' +
      '<span class="lencana">' + NAMA_JENIS[s.jenis] + '</span></div>' +
      (s.stimulus ? renderStimulus(s.stimulus) : '') +
      '<p class="soal-tanya">' + esc(s.pertanyaan) + '</p>' +
      (/benar atau salah/i.test(s.pertanyaan) ? '' : '<p class="petunjuk">' + PETUNJUK[s.jenis] + '</p>') +
      isi +
      '<div class="navigasi-soal">' +
      '<button type="button" class="tombol tombol-garis" data-aksi="sebelumnya"' + (S.posisi === 0 ? ' disabled' : '') + ' aria-label="Soal sebelumnya">' + IKON.kiri + '<span>Sebelumnya</span></button>' +
      '<span class="pemisah"></span>' +
      '<button type="button" class="tombol tombol-ragu' + (ragu ? ' aktif' : '') + '" data-aksi="ragu" aria-pressed="' + ragu + '" aria-label="Tandai ragu-ragu">' + IKON.bendera + '<span class="label-panjang">Ragu-ragu</span><span class="label-pendek">Ragu</span></button>' +
      '<button type="button" class="tombol tombol-garis hanya-hp" data-aksi="buka-nomor" aria-label="Lihat nomor soal">' + IKON.kisi + '<span>Nomor</span></button>' +
      (terakhir
        ? '<button type="button" class="tombol tombol-utama" data-aksi="konfirmasi-kumpul"><span>Selesai</span>' + IKON.centang + '</button>'
        : '<button type="button" class="tombol tombol-utama" data-aksi="berikutnya" aria-label="Soal berikutnya"><span>Berikutnya</span>' + IKON.kanan + '</button>') +
      '</div>';
    if (fokus) {
      var el = kartu.querySelector(fokus);
      if (el) el.focus();
    }
  }

  function jumlahBagian(s) {
    return s.jenis === 'pg' ? 1 : s.jenis === 'bs' ? s.pernyataan.length : s.jenis === 'cocok' ? s.item.length : s.kiri.length;
  }
  function statusSoal(idx) {
    var s = BANK[S.kelas].soal[idx];
    var jw = S.jawaban[idx];
    if (jw === undefined || jw === null) return 'kosong';
    if (s.jenis === 'pg') return 'lengkap';
    var isi = Object.keys(jw).length;
    if (isi === 0) return 'kosong';
    return isi >= jumlahBagian(s) ? 'lengkap' : 'sebagian';
  }
  function hitungStatus() {
    var r = { lengkap: 0, sebagian: 0, kosong: 0, ragu: 0 };
    S.urutan.forEach(function (idx) { r[statusSoal(idx)]++; if (S.ragu[idx]) r.ragu++; });
    return r;
  }

  function renderPanel() {
    var panel = document.getElementById('panel-nomor');
    if (!panel) return;
    var b = BANK[S.kelas];
    var st = hitungStatus();
    var kelompok = URUTAN_JENIS.map(function (j) {
      var tombol = [];
      var awal = null, akhir = null;
      S.urutan.forEach(function (idx, pos) {
        if (b.soal[idx].jenis !== j) return;
        if (awal === null) awal = pos + 1;
        akhir = pos + 1;
        var status = statusSoal(idx);
        var label = { lengkap: 'sudah dijawab', sebagian: 'dijawab sebagian', kosong: 'belum dijawab' }[status] + (S.ragu[idx] ? ', ragu-ragu' : '');
        tombol.push('<button type="button" class="nomor st-' + status + (S.ragu[idx] ? ' ragu' : '') + (pos === S.posisi ? ' kini' : '') +
          '" data-aksi="ke-soal" data-pos="' + pos + '" aria-label="Soal ' + (pos + 1) + ', ' + label + '"' + (pos === S.posisi ? ' aria-current="true"' : '') + '>' + (pos + 1) + '</button>');
      });
      if (!tombol.length) return '';
      return '<div class="kelompok-nomor"><div class="kelompok-judul">' + NAMA_JENIS[j] + ' (' + awal + '–' + akhir + ')</div>' +
        '<div class="grid-nomor">' + tombol.join('') + '</div></div>';
    }).join('');
    panel.innerHTML =
      '<div class="panel-kepala"><h2>Nomor soal</h2><button type="button" class="tombol-ikon hanya-hp" data-aksi="tutup-nomor" aria-label="Tutup daftar nomor">' + IKON.x + '</button></div>' +
      '<p class="ringkas">Dijawab <b>' + st.lengkap + '</b> dari ' + S.urutan.length + ' · Ragu-ragu <b>' + st.ragu + '</b></p>' +
      kelompok +
      '<ul class="keterangan">' +
      '<li><span class="titik lengkap"></span>Sudah dijawab</li>' +
      '<li><span class="titik sebagian"></span>Dijawab sebagian</li>' +
      '<li><span class="titik ragu"></span>Ragu-ragu</li>' +
      '<li><span class="titik"></span>Belum dijawab</li></ul>' +
      '<button type="button" class="tombol tombol-bahaya lebar" data-aksi="konfirmasi-kumpul">Selesai &amp; kumpulkan</button>';
  }

  function keSoal(pos) {
    if (!S) return;
    S.posisi = Math.max(0, Math.min(S.urutan.length - 1, pos));
    simpanS();
    tutupPanelNomor();
    renderSoal();
    renderPanel();
    var kartu = document.getElementById('kartu-soal');
    if (kartu) {
      var atas = kartu.getBoundingClientRect().top + window.scrollY - 80;
      if (window.scrollY > atas) window.scrollTo({ top: Math.max(0, atas), behavior: 'smooth' });
    }
  }

  function jawab(el) {
    var idx = S.urutan[S.posisi];
    var aksi = el.getAttribute('data-aksi');
    var nilai = Number(el.getAttribute('data-nilai'));
    var bagianAttr = el.getAttribute('data-bagian');
    var bagian = bagianAttr === null ? null : Number(bagianAttr);
    var o;
    if (aksi === 'jawab-pg') {
      S.jawaban[idx] = nilai;
    } else if (aksi === 'jawab-bs') {
      o = S.jawaban[idx] || {}; o[bagian] = nilai === 1; S.jawaban[idx] = o;
    } else if (aksi === 'jawab-cocok') {
      o = S.jawaban[idx] || {}; o[bagian] = nilai; S.jawaban[idx] = o;
    } else if (aksi === 'jawab-jodoh') {
      o = S.jawaban[idx] || {};
      if (o[bagian] === nilai) {
        delete o[bagian];
      } else {
        Object.keys(o).forEach(function (k) { if (o[k] === nilai) delete o[k]; });
        o[bagian] = nilai;
      }
      S.jawaban[idx] = o;
    }
    simpanS();
    var pemilih = '[data-aksi="' + aksi + '"][data-nilai="' + nilai + '"]' + (bagian === null ? '' : '[data-bagian="' + bagian + '"]');
    renderSoal(pemilih);
    renderPanel();
  }

  function bukaPanelNomor() {
    var p = document.getElementById('panel-nomor');
    var l = document.getElementById('latar-panel');
    if (p) { p.classList.add('terbuka'); var t = p.querySelector('.nomor.kini') || p.querySelector('button'); if (t) t.focus(); }
    if (l) l.classList.add('terbuka');
  }
  function tutupPanelNomor() {
    var p = document.getElementById('panel-nomor');
    var l = document.getElementById('latar-panel');
    if (p) p.classList.remove('terbuka');
    if (l) l.classList.remove('terbuka');
  }

  function konfirmasiKumpul() {
    var st = hitungStatus();
    var belum = st.kosong + st.sebagian;
    bukaModal('<div class="modal-ikon">' + IKON.centang + '</div>' +
      '<h2 id="judul-modal">Kumpulkan jawaban?</h2>' +
      '<div class="ringkasan-kumpul">' +
      '<div><b>' + st.lengkap + '</b><span>Sudah dijawab</span></div>' +
      '<div><b>' + belum + '</b><span>Belum lengkap</span></div>' +
      '<div><b>' + st.ragu + '</b><span>Ragu-ragu</span></div></div>' +
      (belum > 0 ? '<p>Masih ada <b>' + belum + ' soal</b> yang belum dijawab lengkap.</p>' : '') +
      '<p>Setelah dikumpulkan, jawaban <b>tidak dapat diubah lagi</b>.</p>' +
      '<div class="modal-aksi"><button type="button" class="tombol tombol-garis" data-aksi="tutup-modal" data-fokus>Periksa lagi</button>' +
      '<button type="button" class="tombol tombol-utama" data-aksi="kumpulkan">Ya, kumpulkan</button></div>');
  }

  // ---------- Waktu ----------
  function mulaiDetak() { hentikanDetak(); perbaruiPewaktu(); detak = setInterval(perbaruiPewaktu, 1000); }
  function hentikanDetak() { if (detak) { clearInterval(detak); detak = null; } }
  function perbaruiPewaktu() {
    if (!S) return;
    var sisa = (S.berakhir - Date.now()) / 1000;
    var teks = document.getElementById('pewaktu-teks');
    if (teks) teks.textContent = formatWaktu(sisa);
    var kotak = document.getElementById('pewaktu');
    if (kotak) { kotak.classList.toggle('menipis', sisa <= 600); kotak.classList.toggle('kritis', sisa <= 60); }
    if (sisa <= 600 && sisa > 0 && !S.sudahPeringatanWaktu) {
      S.sudahPeringatanWaktu = true;
      simpanS();
      toast('Sisa waktu 10 menit. Periksa kembali jawabanmu.');
    }
    if (sisa <= 0) kumpulkan('Waktu habis');
  }

  // ---------- Pengawasan: pindah tab & layar penuh ----------
  function masukLayarPenuh() {
    if (!P.layarPenuh) return;
    var el = document.documentElement;
    var minta = el.requestFullscreen || el.webkitRequestFullscreen;
    if (minta && !(document.fullscreenElement || document.webkitFullscreenElement)) {
      try {
        var hasil = minta.call(el);
        if (hasil && hasil.catch) hasil.catch(function () { /* tidak didukung */ });
      } catch (e) { /* tidak didukung */ }
    }
  }
  function keluarLayarPenuh() {
    layarPenuhAktif = false;
    var keluar = document.exitFullscreen || document.webkitExitFullscreen;
    if ((document.fullscreenElement || document.webkitFullscreenElement) && keluar) {
      try { var h = keluar.call(document); if (h && h.catch) h.catch(function () {}); } catch (e) { /* abaikan */ }
    }
  }
  function sedangLayarPenuh() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function layarPenuhDidukung() {
    var el = document.documentElement;
    return !!(P.layarPenuh && (el.requestFullscreen || el.webkitRequestFullscreen));
  }
  function saatLayarPenuhBerubah() {
    var penuh = sedangLayarPenuh();
    if (S && P.layarPenuh && layarPenuhAktif && !penuh) {
      // Di HP, pindah tab juga membuat browser keluar dari layar penuh. Tunggu sebentar:
      // jika ternyata siswa meninggalkan halaman, kejadian itu sudah dihitung sebagai satu pelanggaran.
      setTimeout(function () {
        if (!S || sedangPergi || document.hidden || sedangLayarPenuh()) return;
        if (catatPelanggaran('Keluar dari layar penuh')) tampilPeringatan('layar');
      }, 800);
    }
    layarPenuhAktif = penuh;
  }

  // Kejadian yang berdekatan (kurang dari 2 detik) dihitung sebagai satu pelanggaran.
  var JEDA_GABUNG = 2000;
  function catatPelanggaran(jenis) {
    if (!S) return false;
    var akhir = S.pelanggaran[S.pelanggaran.length - 1];
    if (akhir && Date.now() - akhir.waktu < JEDA_GABUNG) return false;
    S.pelanggaran.push({ waktu: Date.now(), jenis: jenis });
    simpanS();
    return true;
  }
  function saatPergi(jenis) {
    if (!S || sedangPergi) return;
    sedangPergi = true;
    catatPelanggaran(jenis);
  }
  function saatKembali() {
    if (!sedangPergi) return;
    sedangPergi = false;
    if (S) tampilPeringatan('tab');
  }
  function tampilPeringatan(jenis) {
    if (!S) return;
    var n = S.pelanggaran.length;
    var batas = Number(P.batasPelanggaran) || 0;
    if (batas > 0 && n >= batas) {
      kumpulkan('Dikumpulkan otomatis karena meninggalkan halaman ujian ' + n + ' kali');
      return;
    }
    var bisaPenuh = layarPenuhDidukung() && !sedangLayarPenuh();
    bukaModal('<div class="modal-ikon peringatan">' + IKON.awas + '</div>' +
      '<h2 id="judul-modal">Peringatan' + (n > 1 ? ' ke-' + n : '') + '</h2>' +
      '<p>Kamu terdeteksi <b>' + (jenis === 'layar' ? 'keluar dari layar penuh' : 'meninggalkan halaman ujian') + '</b>' +
      (jenis === 'layar' ? '' : ' (pindah tab, membuka aplikasi lain, atau menutup layar)') + '.</p>' +
      (bisaPenuh ? '<p>Tekan tombol di bawah untuk kembali ke layar penuh.</p>' : '') +
      '<p>Kejadian ini sudah <b>dicatat</b> dan akan dilaporkan kepada guru bersama nilaimu. Total: <b>' + n + ' kali</b>.</p>' +
      (batas > 0 ? '<p>Jika mencapai ' + batas + ' kali, jawabanmu akan dikumpulkan otomatis (tersisa ' + (batas - n) + ' kali).</p>' : '') +
      '<div class="modal-aksi"><button type="button" class="tombol tombol-utama" data-aksi="tutup-peringatan" data-penuh="' + (bisaPenuh ? '1' : '') + '" data-fokus>' +
      (bisaPenuh ? 'Kembali ke layar penuh' : 'Saya mengerti, lanjutkan') + '</button></div>', { wajib: true });
  }

  document.addEventListener('visibilitychange', function () {
    if (!S) return;
    if (document.hidden) saatPergi('Pindah tab atau aplikasi');
    else saatKembali();
  });
  window.addEventListener('blur', function () {
    if (S && !document.hidden) saatPergi('Meninggalkan jendela ujian');
  });
  window.addEventListener('focus', function () {
    if (!document.hidden) saatKembali();
  });
  document.addEventListener('fullscreenchange', saatLayarPenuhBerubah);
  document.addEventListener('webkitfullscreenchange', saatLayarPenuhBerubah);
  ['copy', 'cut', 'contextmenu'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (S) e.preventDefault(); });
  });

  // ---------- Mengumpulkan ----------
  // Penilaian dilakukan di server (Google Apps Script) karena kunci jawaban hanya ada di sana.
  function kumpulkan(alasan) {
    if (!S) return;
    hentikanDetak();
    tutupModal();
    var selesai = Date.now();
    var h = {
      versi: 2, id: S.id, kelas: S.kelas, mapel: S.mapel, nama: S.nama, rombel: S.rombel,
      status: 'menunggu', pelanggaran: S.pelanggaran.length, daftarPelanggaran: S.pelanggaran,
      muatUlang: S.muatUlang || 0, mulai: S.mulai, selesai: selesai,
      durasiDetik: Math.max(0, Math.round((Math.min(selesai, S.berakhir) - S.mulai) / 1000)),
      alasan: alasan || 'Dikumpulkan oleh siswa'
    };
    var kiriman = {
      aksi: 'kumpul', id: h.id, jenjang: h.kelas, nama: h.nama, kelas: h.rombel, jawaban: S.jawaban,
      pelanggaran: h.pelanggaran, muatUlang: h.muatUlang, mulai: h.mulai, selesai: h.selesai,
      durasiDetik: h.durasiDetik, alasan: h.alasan
    };
    simpanHasil(h);
    tulis(KUNCI.antrean, bacaAntrean().filter(function (x) { return x.id !== h.id; }).concat([kiriman]));
    hapus(KUNCI.aktif);
    S = null;
    sedangPergi = false;
    keluarLayarPenuh();
    galatKirim = '';
    tampilHasil(h);
    prosesAntrean();
  }

  function simpanHasil(h) {
    var daftar = baca(KUNCI.selesai, {});
    daftar[kunciSiswa(h.nama, h.rombel)] = h;
    tulis(KUNCI.selesai, daftar);
  }
  function cariHasil(id) {
    var daftar = baca(KUNCI.selesai, {});
    for (var k in daftar) if (daftar[k] && daftar[k].id === id) return daftar[k];
    return null;
  }
  function statusHasil(h) { return h.status || (h.nilai !== undefined ? 'dinilai' : 'menunggu'); }

  // ---------- Server ----------
  function panggilServer(data, batasMs) {
    if (!P.urlServer) return Promise.reject(new Error('Server penilaian belum dipasang.'));
    var ctrl = window.AbortController ? new AbortController() : null;
    var pewaktu = ctrl ? setTimeout(function () { ctrl.abort(); }, batasMs || 30000) : null;
    return fetch(P.urlServer, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (pewaktu) clearTimeout(pewaktu);
      if (!r.ok) throw new Error('Server membalas ' + r.status);
      return r.json().catch(function () { throw new Error('Balasan server tidak terbaca. Periksa pengaturan akses Web App.'); });
    }, function (err) {
      if (pewaktu) clearTimeout(pewaktu);
      throw err;
    });
  }

  function bacaAntrean() { return baca(KUNCI.antrean, []).filter(function (x) { return x && x.aksi === 'kumpul'; }); }
  function keluarkanDariAntrean(id) { tulis(KUNCI.antrean, bacaAntrean().filter(function (x) { return x.id !== id; })); }

  function terapkanHasil(id, tambahan) {
    var h = cariHasil(id);
    if (!h) return;
    Object.keys(tambahan).forEach(function (k) { h[k] = tambahan[k]; });
    simpanHasil(h);
    var el = document.getElementById('status-kirim');
    if (el && el.getAttribute('data-id') === id) tampilHasil(h);
  }

  function prosesAntrean() {
    if (mengirim || !P.urlServer) { perbaruiStatusKirim(); return; }
    var q = bacaAntrean();
    if (!q.length) { perbaruiStatusKirim(); return; }
    mengirim = true;
    galatKirim = '';
    perbaruiStatusKirim();
    var item = q[0];
    panggilServer(item, 45000).then(function (r) {
      if (r && r.ok) {
        keluarkanDariAntrean(item.id);
        terapkanHasil(item.id, {
          status: 'dinilai', nilai: r.nilai, nilaiRemedial: r.nilaiRemedial, kkm: r.kkm,
          tuntas: r.tuntas, rincian: r.rincian
        });
      } else if (r && r.kode === 'sudah') {
        keluarkanDariAntrean(item.id);
        terapkanHasil(item.id, { status: 'ditolak', nilaiLama: r.nilai, waktuLama: r.waktu });
      } else {
        throw new Error((r && r.pesan) || 'Server menolak kiriman.');
      }
      mengirim = false;
      prosesAntrean();
    }).catch(function (err) {
      mengirim = false;
      galatKirim = err && err.name === 'AbortError' ? 'Server terlalu lama menjawab.'
        : err && err.name === 'TypeError' ? 'Tidak ada koneksi ke server.'
        : String((err && err.message) || err);
      perbaruiStatusKirim();
    });
  }

  function perbaruiStatusKirim() {
    var el = document.getElementById('status-kirim');
    if (!el) return;
    var h = cariHasil(el.getAttribute('data-id'));
    if (!h || statusHasil(h) !== 'menunggu') return;
    if (!P.urlServer) {
      el.className = 'status-kirim gagal';
      el.innerHTML = '<span>Server penilaian belum dipasang. Tunjukkan halaman ini kepada guru.</span>';
    } else if (mengirim) {
      el.className = 'status-kirim';
      el.innerHTML = '<span class="pemutar" aria-hidden="true"></span><span>Mengirim dan menilai jawaban…</span>';
    } else if (bacaAntrean().some(function (x) { return x.id === h.id; })) {
      el.className = 'status-kirim gagal';
      el.innerHTML = '<span>Jawaban belum terkirim ke server. Periksa koneksi internet, lalu tekan Kirim ulang.' +
        (galatKirim ? '<br><span class="bantuan">(' + esc(galatKirim) + ')</span>' : '') + '</span>' +
        '<button type="button" class="tombol tombol-garis" data-aksi="kirim-ulang">' + IKON.kirim + 'Kirim ulang</button>';
    }
  }
  window.addEventListener('online', prosesAntrean);

  // ---------- Hasil ----------
  function kartuCatatan(h) {
    return '<div class="kartu"><h2>Catatan pengerjaan</h2><dl class="daftar-info">' +
      '<div><dt>Dikumpulkan pada</dt><dd>' + esc(formatTanggal(h.selesai)) + '</dd></div>' +
      '<div><dt>Lama pengerjaan</dt><dd>' + esc(formatDurasi(h.durasiDetik)) + '</dd></div>' +
      '<div><dt>Meninggalkan halaman ujian</dt><dd>' + h.pelanggaran + ' kali</dd></div>' +
      '<div><dt>Keterangan</dt><dd>' + esc(h.alasan) + '</dd></div>' +
      '</dl></div>';
  }

  function tampilHasil(h) {
    hentikanDetak();
    document.body.classList.remove('mode-ujian');
    var status = statusHasil(h);
    var identitas = '<p class="bantuan" style="font-size:15px">' + esc(h.nama) + ' · ' + esc(h.rombel) + '<br>' + esc(h.mapel) + '</p>';
    var utama, samping;

    if (status === 'dinilai') {
      var baris = URUTAN_JENIS.map(function (j) {
        var r = h.rincian && h.rincian[j];
        if (!r || !r.jumlah) return '';
        return '<tr><td>' + NAMA_JENIS[j] + '</td><td>' + r.benarPenuh + ' / ' + r.jumlah + '</td><td>' + angka(r.poin) + ' / ' + angka(r.maks) + '</td></tr>';
      }).join('');
      var catatan = h.tuntas
        ? 'Nilai remedial yang dicatat: <b>' + h.nilaiRemedial + '</b>' + (h.nilai > h.kkm ? '<br><span class="bantuan">Nilai remedial paling tinggi sama dengan KKM.</span>' : '')
        : 'Nilai remedial yang dicatat: <b>' + h.nilaiRemedial + '</b><br><span class="bantuan">Nilaimu belum mencapai KKM. Silakan hubungi guru mata pelajaran untuk tindak lanjut.</span>';
      utama = '<div class="ikon-bulat ' + (h.tuntas ? 'lulus' : 'belum') + '">' + (h.tuntas ? IKON.centangBesar : IKON.info) + '</div>' +
        '<h1 style="font-size:28px">Remedial selesai</h1>' + identitas +
        '<div class="angka-nilai">' + h.nilai + '</div>' +
        '<p class="bantuan">Nilai hasil pengerjaan</p>' +
        '<div class="status ' + (h.tuntas ? 'lulus' : 'belum') + '">' + (h.tuntas ? 'Tuntas' : 'Belum tuntas') + ' (KKM ' + h.kkm + ')</div>' +
        '<div class="kotak-catatan">' + catatan + '</div>';
      samping = '<div class="kartu"><h2>Rincian per jenis soal</h2>' +
        '<table class="tabel-rincian"><thead><tr><th>Jenis soal</th><th>Benar penuh</th><th>Poin</th></tr></thead><tbody>' + baris + '</tbody>' +
        '<tfoot><tr><td>Total nilai</td><td></td><td>' + h.nilai + ' / 100</td></tr></tfoot></table>' +
        '<p class="bantuan" style="margin-top:10px">Soal benar–salah, mencocokkan, dan menjodohkan dinilai sebagian sesuai jumlah bagian yang benar.</p></div>' +
        kartuCatatan(h) +
        '<div class="kartu"><h2>Pengiriman nilai</h2><div class="status-kirim ok">' + IKON.centang + '<span>Nilai sudah tercatat di rekap guru.</span></div></div>';
    } else if (status === 'ditolak') {
      utama = '<div class="ikon-bulat belum">' + IKON.info + '</div>' +
        '<h1 style="font-size:28px">Jawaban tidak dinilai</h1>' + identitas +
        '<div class="kotak-catatan">Remedial atas nama ini sudah pernah dikumpulkan' +
        (h.waktuLama ? ' pada ' + esc(formatTanggal(h.waktuLama)) : '') +
        (h.nilaiLama !== undefined && h.nilaiLama !== '' ? ' dengan nilai <b>' + esc(h.nilaiLama) + '</b>' : '') +
        ', jadi pengerjaan ini tidak dicatat.<br><span class="bantuan">Jika ini keliru, hubungi guru mata pelajaran.</span></div>';
      samping = kartuCatatan(h);
    } else {
      utama = '<div class="ikon-bulat tunggu">' + IKON.jamBesar + '</div>' +
        '<h1 style="font-size:28px">Jawaban terkumpul</h1>' + identitas +
        '<div id="status-kirim" class="status-kirim" data-id="' + esc(h.id) + '"></div>' +
        '<div class="kotak-catatan">Nilai akan muncul di sini setelah jawaban dinilai server.<br><span class="bantuan">Jawabanmu sudah tersimpan di perangkat ini. Jangan menghapus data browser sebelum nilai muncul.</span></div>';
      samping = kartuCatatan(h);
    }

    app.innerHTML = kepalaUmum() +
      '<main class="halaman"><div class="hasil">' +
      '<section class="kartu-nilai">' + utama + '</section>' +
      '<section class="hasil-samping">' + samping +
      '<div class="aksi-hasil">' +
      '<button type="button" class="tombol tombol-garis" data-aksi="cetak">Cetak bukti</button>' +
      '<button type="button" class="tombol tombol-utama" data-aksi="beranda">Kembali ke beranda</button></div>' +
      '</section></div></main>';
    perbaruiStatusKirim();
    window.scrollTo(0, 0);
    if (status === 'menunggu' && !mengirim) setTimeout(prosesAntrean, 0);
  }

  // ---------- Melanjutkan pengerjaan ----------
  function tawarkanLanjut() {
    var sisa = (S.berakhir - Date.now()) / 1000;
    bukaModal('<div class="modal-ikon">' + IKON.jam + '</div>' +
      '<h2 id="judul-modal">Lanjutkan remedial</h2>' +
      '<p>Pengerjaan atas nama <b>' + esc(S.nama) + '</b> (' + esc(S.rombel) + ') belum selesai. Sisa waktu <b>' + formatWaktu(sisa) + '</b>, dan waktu tetap berjalan.</p>' +
      '<div class="modal-aksi"><button type="button" class="tombol tombol-garis" data-aksi="bukan-saya">Bukan saya</button>' +
      '<button type="button" class="tombol tombol-utama" data-aksi="lanjutkan" data-fokus>Lanjutkan</button></div>', { wajib: true });
  }
  function konfirmasiBukanSaya() {
    bukaModal('<div class="modal-ikon peringatan">' + IKON.awas + '</div>' +
      '<h2 id="judul-modal">Kumpulkan pengerjaan sebelumnya?</h2>' +
      '<p>Pengerjaan atas nama <b>' + esc(S.nama) + '</b> akan <b>dikumpulkan</b> dengan jawaban yang sudah ada, lalu kamu bisa mulai dengan namamu sendiri.</p>' +
      '<div class="modal-aksi"><button type="button" class="tombol tombol-garis" data-aksi="batal-bukan-saya" data-fokus>Batal</button>' +
      '<button type="button" class="tombol tombol-bahaya" data-aksi="kumpulkan-orang-lain">Ya, kumpulkan</button></div>', { wajib: true });
  }

  // ---------- Klik ----------
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-aksi]');
    if (!el || el.disabled) return;
    var aksi = el.getAttribute('data-aksi');
    switch (aksi) {
      case 'tema': gantiTema(); break;
      case 'pilih-jenjang': {
        var k = el.getAttribute('data-kelas');
        if (form.jenjang !== k) { form.jenjang = k; form.rombel = ''; form.nama = ''; }
        tampilBeranda();
        var t = app.querySelector('[data-aksi="pilih-jenjang"][data-kelas="' + k + '"]');
        if (t) t.focus();
        var f = document.getElementById('form-mulai');
        if (f && window.innerWidth < 900) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
      case 'mulai-ujian': mulaiUjian(); break;
      case 'tutup-modal': tutupModal(); break;
      case 'tutup-latar': if (e.target === el) tutupModal(); break;
      case 'jawab-pg': case 'jawab-bs': case 'jawab-cocok': case 'jawab-jodoh': if (S) jawab(el); break;
      case 'sebelumnya': if (S) keSoal(S.posisi - 1); break;
      case 'berikutnya': if (S) keSoal(S.posisi + 1); break;
      case 'ke-soal': if (S) keSoal(Number(el.getAttribute('data-pos'))); break;
      case 'ragu': {
        if (!S) break;
        var idx = S.urutan[S.posisi];
        if (S.ragu[idx]) delete S.ragu[idx]; else S.ragu[idx] = true;
        simpanS(); renderSoal('[data-aksi="ragu"]'); renderPanel();
        break;
      }
      case 'buka-nomor': bukaPanelNomor(); break;
      case 'tutup-nomor': tutupPanelNomor(); break;
      case 'konfirmasi-kumpul': tutupPanelNomor(); konfirmasiKumpul(); break;
      case 'kumpulkan': kumpulkan('Dikumpulkan oleh siswa'); break;
      case 'tutup-peringatan':
        tutupModal();
        if (el.getAttribute('data-penuh')) masukLayarPenuh();
        break;
      case 'lanjutkan': tutupModal(); masukLayarPenuh(); break;
      case 'bukan-saya': konfirmasiBukanSaya(); break;
      case 'batal-bukan-saya': tawarkanLanjut(); break;
      case 'kumpulkan-orang-lain': kumpulkan('Dikumpulkan karena perangkat dipakai siswa lain'); break;
      case 'lihat-hasil': {
        var h = baca(KUNCI.selesai, {})[el.getAttribute('data-kunci')];
        tutupModal();
        if (h) tampilHasil(h);
        break;
      }
      case 'beranda':
        form = { jenjang: null, nama: '', rombel: '' };
        tampilBeranda();
        window.scrollTo(0, 0);
        break;
      case 'cetak': window.print(); break;
      case 'kirim-ulang': prosesAntrean(); break;
    }
  });

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'form-mulai') { e.preventDefault(); kirimForm(); }
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'isian-rombel') {
      form.rombel = e.target.value;
      form.nama = '';
      tampilGalat('galat-rombel', '');
      tampilGalat('galat-nama', '');
      perbaruiIsianNama();
    }
    if (e.target && e.target.id === 'isian-nama') { form.nama = e.target.value; tampilGalat('galat-nama', ''); }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'isian-nama') form.nama = e.target.value;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modalTerbuka() && !modalRoot.querySelector('[data-wajib]')) tutupModal();
    else tutupPanelNomor();
  });

  // ---------- Mulai ----------
  function init() {
    if (!Object.keys(BANK).length) {
      app.innerHTML = '<main class="halaman"><div class="pemberitahuan">' + IKON.infoKecil + '<span>Data soal tidak ditemukan. Pastikan file assets/bank-soal.js tersedia.</span></div></main>';
      return;
    }
    var tersimpan = baca(KUNCI.aktif, null);
    if (tersimpan && tersimpan.versi === 1 && BANK[tersimpan.kelas]) {
      S = tersimpan;
      S.muatUlang = (S.muatUlang || 0) + 1;
      simpanS();
      if (Date.now() >= S.berakhir) { kumpulkan('Waktu habis'); return; }
      tampilUjian();
      tawarkanLanjut();
    } else {
      if (tersimpan) hapus(KUNCI.aktif);
      tampilBeranda();
    }
    prosesAntrean();
  }

  init();
})();
