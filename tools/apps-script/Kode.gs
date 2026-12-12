/**
 * SERVER PENILAIAN REMEDIAL PSAS (Google Apps Script)
 *
 * - Menilai jawaban siswa memakai kunci di file Kunci.gs, sehingga kunci
 *   jawaban tidak pernah dikirim ke perangkat siswa.
 * - Mencatat nilai ke sheet "Rekap".
 * - Menolak nama + kelas yang sudah pernah mengumpulkan.
 *
 * Proyek Apps Script berisi 2 file: Kode.gs (file ini) dan Kunci.gs (rahasia).
 * Cara memasang ada di README.md, bagian "Memasang server penilaian".
 */

// ===== PENGATURAN (samakan dengan assets/config.js) =====
var KKM = 75;
var SATU_KALI_PENGERJAAN = true;
var NAMA_SHEET = 'Rekap';          // semua data lengkap (dipakai server, jangan diubah namanya)
// Sheet rekap sederhana per kelas: Nama, Waktu pengerjaan (tanggal dan jam), Nilai, Status, Jumlah peringatan.
var DAFTAR_KELAS = ['X Farmasi', 'X Keperawatan', 'XI Farmasi', 'XI Keperawatan', 'XII Farmasi', 'XII Keperawatan'];
// ID spreadsheet rekap (opsional). Kosongkan: server memakai spreadsheet tempat skrip ini
// dibuat, atau membuat spreadsheet baru "Rekap Remedial PSAS" di Google Drive Anda.
var ID_SPREADSHEET = '';
// =========================================================

var URUTAN_JENIS = ['pg', 'bs', 'cocok', 'jodoh'];
var KOLOM = [
  ['waktu', 'Waktu selesai'],
  ['nama', 'Nama lengkap'],
  ['kelas', 'Kelas'],
  ['jenjang', 'Jenjang'],
  ['mapel', 'Mata pelajaran'],
  ['nilai', 'Nilai'],
  ['nilaiRemedial', 'Nilai remedial (dicatat)'],
  ['kkm', 'KKM'],
  ['status', 'Status'],
  ['poinPG', 'Poin pilihan ganda'],
  ['poinBS', 'Poin benar-salah'],
  ['poinMencocokkan', 'Poin mencocokkan'],
  ['poinMenjodohkan', 'Poin menjodohkan'],
  ['meninggalkanHalaman', 'Meninggalkan halaman (kali)'],
  ['muatUlang', 'Muat ulang halaman (kali)'],
  ['lamaPengerjaan', 'Lama pengerjaan'],
  ['keterangan', 'Keterangan'],
  ['id', 'ID pengerjaan'],
  ['jawaban', 'Data jawaban (untuk penilaian ulang)']
];

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return balas({ ok: false, kode: 'format', pesan: 'Data yang dikirim tidak terbaca.' });
  }
  var kunci = LockService.getScriptLock();
  kunci.waitLock(25000);
  try {
    if (data.aksi === 'cek') return balas(cek(data));
    if (data.aksi === 'kumpul') return balas(kumpul(data));
    return balas({ ok: false, kode: 'aksi', pesan: 'Permintaan tidak dikenal.' });
  } catch (err) {
    return balas({ ok: false, kode: 'galat', pesan: String(err) });
  } finally {
    kunci.releaseLock();
  }
}

function doGet() {
  var siap = typeof KUNCI === 'object' && KUNCI !== null;
  return balas({
    ok: siap,
    pesan: siap ? 'Server penilaian Remedial PSAS aktif.' : 'File Kunci.gs belum diisi.',
    jenjang: siap ? Object.keys(KUNCI) : []
  });
}

/**
 * Jalankan SEKALI dari editor Apps Script (pilih "siapkan" lalu klik Jalankan) dan izinkan aksesnya.
 * Fungsi ini menyiapkan spreadsheet rekap dan menuliskan tautannya di Log eksekusi.
 */
function siapkan() {
  var ss = ambilSpreadsheet();
  ambilSheet();
  perbaruiRekapKelas(null);
  Logger.log('Kunci jawaban: ' + (typeof KUNCI === 'object' ? 'terisi (' + Object.keys(KUNCI).join(', ') + ')' : 'BELUM DIISI'));
  Logger.log('Rekap nilai ada di: ' + ss.getUrl());
}

// ---------- Permintaan ----------

/** Dipanggil saat siswa akan mulai: apakah nama + kelas ini sudah pernah mengumpulkan? */
function cek(data) {
  if (!SATU_KALI_PENGERJAAN) return { ok: true, sudah: false };
  var ada = cariSiswa(ambilSheet(), data.nama, data.kelas, null);
  if (!ada) return { ok: true, sudah: false };
  return { ok: true, sudah: true, nilai: ada.nilai, waktu: ada.waktu };
}

/** Dipanggil saat siswa mengumpulkan: nilai jawaban lalu catat ke Rekap. */
function kumpul(data) {
  var soal = KUNCI[data.jenjang];
  if (!soal) return { ok: false, kode: 'jenjang', pesan: 'Jenjang kelas tidak dikenal.' };
  if (!data.id || !rapikan(data.nama) || !data.kelas) return { ok: false, kode: 'data', pesan: 'Data siswa tidak lengkap.' };

  var sheet = ambilSheet();
  var hasil = nilaiJawaban(data.jenjang, data.jawaban || {});

  // Kiriman yang sama dikirim ulang (misalnya internet putus): jangan dicatat dua kali.
  if (barisDenganId(sheet, data.id)) return jawabanHasil(hasil, true);

  if (SATU_KALI_PENGERJAAN) {
    var ada = cariSiswa(sheet, data.nama, data.kelas, data.id);
    if (ada) {
      return {
        ok: false, kode: 'sudah', nilai: ada.nilai, waktu: ada.waktu,
        pesan: 'Remedial atas nama ini sudah pernah dikumpulkan.'
      };
    }
  }

  var isi = {
    waktu: data.selesai ? new Date(data.selesai) : new Date(),
    nama: rapikan(data.nama),
    kelas: data.kelas,
    jenjang: data.jenjang,
    mapel: soal.mapel,
    nilai: hasil.nilai,
    nilaiRemedial: hasil.nilaiRemedial,
    kkm: KKM,
    status: hasil.tuntas ? 'Tuntas' : 'Belum tuntas',
    poinPG: hasil.rincian.pg.poin,
    poinBS: hasil.rincian.bs.poin,
    poinMencocokkan: hasil.rincian.cocok.poin,
    poinMenjodohkan: hasil.rincian.jodoh.poin,
    meninggalkanHalaman: Number(data.pelanggaran) || 0,
    muatUlang: Number(data.muatUlang) || 0,
    lamaPengerjaan: formatDurasi(Number(data.durasiDetik) || 0),
    keterangan: String(data.alasan || ''),
    id: String(data.id),
    jawaban: JSON.stringify(data.jawaban || {})
  };
  sheet.appendRow(KOLOM.map(function (k) { return isi[k[0]]; }));
  try { perbaruiRekapKelas(null); } catch (err) { /* rekap per kelas gagal: data utama tetap tersimpan */ }
  return jawabanHasil(hasil, false);
}

function jawabanHasil(hasil, ganda) {
  return {
    ok: true, ganda: ganda, nilai: hasil.nilai, nilaiRemedial: hasil.nilaiRemedial,
    kkm: KKM, tuntas: hasil.tuntas, rincian: hasil.rincian
  };
}

// ---------- Penilaian ----------

/** Nilai satu soal: 0 sampai 1. Soal berbagian dinilai sebagian. */
function skorSoal(s, jw) {
  if (jw === undefined || jw === null) return 0;
  if (s.jenis === 'pg') return Number(jw) === s.k ? 1 : 0;
  var benar = 0;
  for (var j = 0; j < s.k.length; j++) {
    var v = jw[j];
    if (v === undefined || v === null) continue;
    if (s.jenis === 'bs') v = (v === true || v === 1 || v === '1') ? 1 : 0;
    if (Number(v) === s.k[j]) benar++;
  }
  return benar / s.k.length;
}

function nilaiJawaban(jenjang, jawaban) {
  var daftar = KUNCI[jenjang].soal;
  var poinSoal = 100 / daftar.length;
  var rincian = {};
  URUTAN_JENIS.forEach(function (j) { rincian[j] = { jumlah: 0, poin: 0, maks: 0, benarPenuh: 0 }; });
  var total = 0;
  daftar.forEach(function (s, idx) {
    var f = skorSoal(s, jawaban[idx]);
    var r = rincian[s.jenis];
    r.jumlah++;
    r.maks += poinSoal;
    r.poin += f * poinSoal;
    if (f === 1) r.benarPenuh++;
    total += f * poinSoal;
  });
  URUTAN_JENIS.forEach(function (j) {
    rincian[j].poin = Math.round(rincian[j].poin * 10) / 10;
    rincian[j].maks = Math.round(rincian[j].maks * 10) / 10;
  });
  var nilai = Math.round(total);
  return { nilai: nilai, nilaiRemedial: Math.min(nilai, KKM), tuntas: nilai >= KKM, rincian: rincian };
}

/**
 * Jalankan fungsi ini dari editor Apps Script (pilih "nilaiUlangSemua" lalu Jalankan)
 * setelah memperbaiki kunci jawaban di Kunci.gs. Semua nilai di Rekap dihitung ulang.
 */
function nilaiUlangSemua() {
  var sheet = ambilSheet();
  var n = sheet.getLastRow();
  if (n < 2) return;
  var nilai = sheet.getDataRange().getValues();
  var col = {};
  KOLOM.forEach(function (k, i) { col[k[0]] = i; });
  for (var r = 1; r < nilai.length; r++) {
    var baris = nilai[r];
    if (!KUNCI[baris[col.jenjang]] || !baris[col.jawaban]) continue;
    var h = nilaiJawaban(String(baris[col.jenjang]), JSON.parse(baris[col.jawaban]));
    baris[col.nilai] = h.nilai;
    baris[col.nilaiRemedial] = h.nilaiRemedial;
    baris[col.kkm] = KKM;
    baris[col.status] = h.tuntas ? 'Tuntas' : 'Belum tuntas';
    baris[col.poinPG] = h.rincian.pg.poin;
    baris[col.poinBS] = h.rincian.bs.poin;
    baris[col.poinMencocokkan] = h.rincian.cocok.poin;
    baris[col.poinMenjodohkan] = h.rincian.jodoh.poin;
  }
  sheet.getRange(1, 1, nilai.length, KOLOM.length).setValues(nilai);
  perbaruiRekapKelas(null);
}

/**
 * Menyusun ulang sheet rekap per kelas dari sheet "Rekap".
 * kelas = nama kelas tertentu, atau null untuk semua kelas.
 * Jika baris di sheet "Rekap" dihapus, jalankan fungsi ini dari editor agar rekap per kelas ikut diperbarui.
 */
function perbaruiRekapKelas(kelas) {
  var ss = ambilSpreadsheet();
  var data = semuaBaris(ambilSheet());
  var c = {};
  KOLOM.forEach(function (k, i) { c[k[0]] = i; });
  var daftar = kelas ? [kelas] : DAFTAR_KELAS.slice();
  data.forEach(function (b) { var k = String(b[c.kelas]); if (!kelas && daftar.indexOf(k) < 0) daftar.push(k); });
  daftar.forEach(function (namaKelas) {
    var baris = data.filter(function (b) { return String(b[c.kelas]) === namaKelas; })
      .sort(function (a, b) { return String(a[c.nama]).localeCompare(String(b[c.nama])); })
      .map(function (b, i) {
        return [i + 1, b[c.nama], b[c.waktu], b[c.nilai], b[c.status], Number(b[c.meninggalkanHalaman]) || 0];
      });
    var sh = ss.getSheetByName(namaKelas);
    if (!sh) {
      var urutan = DAFTAR_KELAS.indexOf(namaKelas);
      sh = urutan >= 0 ? ss.insertSheet(namaKelas, Math.min(urutan, ss.getSheets().length)) : ss.insertSheet(namaKelas);
    }
    sh.clearContents();
    var isi = [['No', 'Nama', 'Waktu pengerjaan', 'Nilai', 'Status', 'Jumlah peringatan']].concat(baris);
    sh.getRange(1, 1, isi.length, 6).setValues(isi);
    sh.getRange(1, 1, 1, 6).setFontWeight('bold');
    if (baris.length) sh.getRange(2, 3, baris.length, 1).setNumberFormat('dd/mm/yyyy hh:mm');
    sh.setFrozenRows(1);
  });
}

// ---------- Sheet ----------

function ambilSpreadsheet() {
  if (ID_SPREADSHEET) return SpreadsheetApp.openById(ID_SPREADSHEET);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;
  // Skrip berdiri sendiri (tidak dibuat dari dalam Google Sheets): pakai atau buat spreadsheet sendiri.
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('ID_SPREADSHEET');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (e) { /* terhapus: buat yang baru */ }
  }
  ss = SpreadsheetApp.create('Rekap Remedial PSAS');
  props.setProperty('ID_SPREADSHEET', ss.getId());
  return ss;
}

function ambilSheet() {
  var ss = ambilSpreadsheet();
  var sheet = ss.getSheetByName(NAMA_SHEET) || ss.insertSheet(NAMA_SHEET);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(KOLOM.map(function (k) { return k[1]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, KOLOM.length).setFontWeight('bold');
  }
  return sheet;
}

function semuaBaris(sheet) {
  if (sheet.getLastRow() < 2) return [];
  return sheet.getDataRange().getValues().slice(1);
}

function barisDenganId(sheet, id) {
  var c = indeksKolom('id');
  return semuaBaris(sheet).some(function (b) { return String(b[c]) === String(id); });
}

function cariSiswa(sheet, nama, kelas, kecualiId) {
  var cn = indeksKolom('nama'), ck = indeksKolom('kelas'), ci = indeksKolom('id');
  var cv = indeksKolom('nilai'), cw = indeksKolom('waktu');
  var target = rapikan(nama).toLowerCase();
  var baris = semuaBaris(sheet);
  for (var i = 0; i < baris.length; i++) {
    var b = baris[i];
    if (rapikan(b[cn]).toLowerCase() === target && String(b[ck]) === String(kelas) &&
        (kecualiId === null || String(b[ci]) !== String(kecualiId))) {
      var w = b[cw];
      return { nilai: b[cv], waktu: w instanceof Date ? w.toISOString() : String(w) };
    }
  }
  return null;
}

// ---------- Bantuan ----------

function indeksKolom(nama) {
  for (var i = 0; i < KOLOM.length; i++) if (KOLOM[i][0] === nama) return i;
  return -1;
}
function rapikan(t) { return String(t === undefined || t === null ? '' : t).trim().replace(/\s+/g, ' '); }
function formatDurasi(detik) {
  detik = Math.max(0, Math.round(detik));
  var j = Math.floor(detik / 3600), m = Math.floor((detik % 3600) / 60), d = detik % 60;
  return (j ? j + ' jam ' : '') + m + ' menit ' + d + ' detik';
}
function balas(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
