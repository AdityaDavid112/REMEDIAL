# Remedial PSAS

Website remedial Penilaian Sumatif Akhir Semester (PSAS) untuk kelas X, XI, dan XII (Farmasi dan Keperawatan).
Siswa memilih jenjang, kelas, dan namanya dari daftar, lalu langsung mengerjakan 25 soal.

## Fitur

- Satu mata pelajaran per jenjang:
  - X: Koding dan Kecerdasan Artifisial
  - XI: Teknologi Informatika
  - XII: Teknologi Informatika
- Empat jenis soal: pilihan ganda (12), benar–salah (5), mencocokkan (4), menjodohkan (4).
- Urutan soal di setiap bagian dan urutan pilihan jawaban diacak untuk tiap siswa.
- Waktu 2 jam dengan hitung mundur; jawaban dikumpulkan otomatis saat waktu habis.
- Panel nomor soal dengan tanda sudah dijawab, dijawab sebagian, ragu-ragu, dan belum dijawab.
- Jawaban tersimpan otomatis; jika halaman tertutup, pengerjaan bisa dilanjutkan di perangkat yang sama.
- Peringatan setiap kali siswa pindah tab, membuka aplikasi lain, atau keluar dari layar penuh. Jumlahnya dicatat dan ikut dikirim ke guru.
- Nilai 0–100 (4 poin per soal; benar–salah, mencocokkan, dan menjodohkan dinilai sebagian).
- Status Tuntas/Belum tuntas dengan KKM 75. Nilai remedial yang dicatat paling tinggi sama dengan KKM.
- **Penilaian di server Google Apps Script.** Kunci jawaban tidak pernah dikirim ke perangkat siswa, jadi tidak bisa dilihat lewat kode halaman.
- Satu kali pengerjaan untuk nama dan kelas yang sama, diperiksa di perangkat dan di server.
- Nilai otomatis tercatat di Google Sheets. Jika internet putus saat mengumpulkan, jawaban tetap tersimpan dan dikirim ulang.
- Mode terang dan gelap, nyaman dibuka di HP maupun laptop.

## Struktur folder

| Lokasi | Isi |
|---|---|
| `index.html` | Halaman website |
| `assets/config.js` | **Pengaturan** (nama sekolah, durasi, KKM, kelas, URL server, dll.) |
| `assets/app.js` | Logika website |
| `assets/style.css` | Tampilan (tema Klinik Teal) |
| `assets/daftar-siswa.js` | Daftar nama siswa per kelas untuk pilihan nama (dibuat otomatis, hanya nama) |
| `assets/bank-soal.js` | Soal untuk website, **tanpa kunci jawaban** (dibuat otomatis) |
| `tools/apps-script/Kode.gs` | Kode server penilaian untuk Google Apps Script |
| `tools/build-siswa.py` | Pembuat `assets/daftar-siswa.js` dari file nilai rapor |
| `tools/build-soal.py` | Pembuat `assets/bank-soal.js` dan `rahasia/Kunci.gs` |
| `rahasia/` | Sumber soal, kunci jawaban, `Kunci.gs`, dan file nilai rapor (`nilai-rapor/`). **Tidak diunggah ke GitHub** (lihat `.gitignore`); simpan salinannya di tempat aman. |

## Mengubah pengaturan

Buka `assets/config.js`, lalu ubah nilainya, misalnya `namaSekolah`, `durasiMenit`, `kkm`, atau `remedialDibuka`.
Jika `kkm` atau `satuKaliPengerjaan` diubah, ubah juga `KKM` dan `SATU_KALI_PENGERJAAN` di bagian atas `Kode.gs` di Apps Script.

## Mengubah soal

1. Ubah soal di `rahasia/kelas-x.json`, `rahasia/kelas-xi.json`, atau `rahasia/kelas-xii.json`.
2. Jalankan `python3 tools/build-soal.py`. Perintah ini memperbarui `assets/bank-soal.js` (soal untuk website) dan `rahasia/Kunci.gs` (kunci untuk server).
3. Tempel ulang isi `rahasia/Kunci.gs` ke file **Kunci.gs** di Apps Script, lalu simpan.
4. Jika ada kunci yang diperbaiki setelah siswa mengerjakan, buka Apps Script, pilih fungsi **nilaiUlangSemua**, lalu klik **Jalankan**. Semua nilai di sheet Rekap dihitung ulang dari jawaban yang tersimpan.

## Mengubah daftar siswa

1. Simpan file nilai rapor (.xlsx) setiap kelas di `rahasia/nilai-rapor/`. Format file sama dengan rekap nilai rapor: baris `Kelas : X Farmasi` dan kolom `Nama Siswa`.
2. Jalankan `python3 tools/build-siswa.py`. Hanya nama dan kelas yang masuk ke website; NIS dan nilai tidak ikut.

Jika sebuah kelas tidak ada di daftar, siswa kelas itu menulis namanya sendiri.

## Menjalankan di komputer sendiri

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
```

lalu buka `http://localhost:8000`.

## Memasang server penilaian (wajib)

Website ini **tidak bisa dikerjakan** sebelum server penilaian dipasang, karena kunci jawaban hanya ada di server.

1. Buat Google Sheets baru, misalnya "Rekap Remedial PSAS".
2. Klik **Ekstensi → Apps Script**. Hapus isi file `Kode.gs` bawaan, lalu tempel isi `tools/apps-script/Kode.gs`.
3. Klik **+** di sebelah **File → Skrip**, beri nama `Kunci`, lalu tempel seluruh isi `rahasia/Kunci.gs`. Klik **Simpan**.
4. Klik **Terapkan → Deployment baru**, pilih jenis **Aplikasi web**.
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
5. Klik **Terapkan**, izinkan akses, lalu salin **URL aplikasi web** (berakhiran `/exec`).
6. Di editor Apps Script, pilih fungsi **siapkan** di bilah atas, klik **Jalankan**, lalu izinkan akses. Tautan spreadsheet rekap tertulis di **Log eksekusi**. Jika proyek Apps Script dibuat langsung di script.google.com (bukan dari menu Ekstensi di Google Sheets), server otomatis membuat spreadsheet baru bernama "Rekap Remedial PSAS" di Google Drive Anda.
7. Buka URL tersebut di browser. Jika muncul `"Server penilaian Remedial PSAS aktif."`, server siap.
8. Tempel URL tersebut ke `urlServer` di `assets/config.js`.

Jika `Kode.gs` atau `Kunci.gs` diubah setelahnya, klik **Terapkan → Kelola deployment → ikon pensil → Versi: Versi baru → Terapkan** agar perubahan dipakai. URL-nya tetap sama.

Nilai tercatat di spreadsheet **Rekap Remedial PSAS** (Google Drive Anda):

- **Satu sheet per kelas** (X Farmasi, X Keperawatan, XI Farmasi, XI Keperawatan, XII Farmasi, XII Keperawatan) berisi rekap sederhana: No, Nama, Waktu pengerjaan (tanggal dan jam dikumpulkan), Nilai (nilai asli hasil pengerjaan), Status, dan Jumlah peringatan (berapa kali siswa meninggalkan halaman ujian). Sheet ini disusun ulang otomatis setiap ada siswa yang mengumpulkan.
- Sheet **Rekap** berisi data lengkap dan dipakai server; jangan diganti namanya.

Data lengkap di sheet **Rekap**: nama, kelas, nilai, status, poin per jenis soal, jumlah meninggalkan halaman, muat ulang, lama pengerjaan, dan data jawaban. Untuk mengizinkan siswa mengulang, hapus barisnya di sheet Rekap, lalu jalankan fungsi **perbaruiRekapKelas** dari editor Apps Script agar sheet per kelas ikut diperbarui. Jika siswa memakai perangkat yang sama, hapus juga data situs ini di browser perangkat tersebut.

## Catatan keamanan

- Website hanya berisi soal. Kunci jawaban ada di `Kunci.gs` milik guru di Google Apps Script, dan penilaian dilakukan di sana.
- Siswa hanya melihat nilai total dan rincian per jenis soal, bukan soal mana yang benar atau salah.
- Jangan unggah folder `rahasia/` ke GitHub atau membagikan `Kunci.gs`.
- Siswa yang iseng bisa mengirim jawaban dengan nama palsu. Semua kiriman tercatat di sheet Rekap, jadi guru bisa memeriksa nama yang tidak dikenal.
