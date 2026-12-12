/*
 * PENGATURAN REMEDIAL PSAS
 * Guru cukup mengubah nilai-nilai di bawah ini.
 */
window.PENGATURAN = {
  namaUjian: "Remedial PSAS",
  namaSekolah: "SMKS Sentosa Cilawu",
  tahunAjaran: "2026/2027",

  // Lama pengerjaan dalam menit (120 = 2 jam).
  durasiMenit: 120,

  // Kriteria Ketuntasan Minimal. Nilai remedial yang dicatat paling tinggi sama dengan KKM.
  kkm: 75,

  // Nama kelas di setiap jenjang. Akan tampil sebagai "X Farmasi", "XI Keperawatan", dst.
  rombel: ["Farmasi", "Keperawatan"],

  // false = remedial ditutup (siswa tidak bisa mulai mengerjakan).
  remedialDibuka: true,
  pesanDitutup: "Remedial belum dibuka atau sudah ditutup. Silakan hubungi guru mata pelajaran.",

  // URL Web App Google Apps Script yang menilai jawaban dan mencatat nilai ke Google Sheets.
  // WAJIB diisi: kunci jawaban hanya ada di server ini, jadi tanpa URL ini remedial tidak bisa dikerjakan.
  // Bentuknya seperti "https://script.google.com/macros/s/XXXX/exec". Cara membuatnya ada di README.md.
  urlServer: "https://script.google.com/macros/s/AKfycbyQaCNgjhVsM8GeD4CxgVmJbAg7EUIYDB4hkdoEY31fGog-8BLbD5mFqHBZSsD2VDW2SQ/exec",

  // Peringatan saat siswa pindah tab, pindah aplikasi, atau keluar dari layar penuh.
  // 0 = hanya peringatan dan dicatat. Angka lain, misalnya 5 = jawaban otomatis
  // dikumpulkan setelah siswa meninggalkan halaman ujian sebanyak 5 kali.
  batasPelanggaran: 0,

  // Minta layar penuh saat mengerjakan (tidak semua HP mendukung).
  layarPenuh: true,

  // true = nama + kelas yang sama hanya bisa mengerjakan satu kali (diperiksa di perangkat dan di server).
  // Samakan dengan SATU_KALI_PENGERJAAN di Kode.gs. KKM juga harus sama dengan KKM di Kode.gs.
  satuKaliPengerjaan: true,
};
