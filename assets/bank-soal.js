/* Dibuat otomatis oleh tools/build-soal.py. Jangan diubah langsung.
   File ini sengaja tidak berisi kunci jawaban: penilaian dilakukan di Google Apps Script. */
window.BANK_SOAL = {
 "X": {
  "kelas": "X",
  "mapel": "Koding dan Kecerdasan Artifisial",
  "topik": "Berpikir komputasional, algoritma, analisis data",
  "soal": [
   {
    "id": 1,
    "jenis": "pg",
    "pertanyaan": "Langkah ketua tim paling tepat dianalisis sebagai penerapan …",
    "stimulus": "Tim UKS menyiapkan pemeriksaan kesehatan untuk 600 siswa. Ketua tim membagi pekerjaan menjadi pendaftaran, pengukuran tinggi dan berat badan, pemeriksaan tekanan darah, serta pencatatan hasil, lalu menugaskan anggota yang berbeda pada setiap bagian.",
    "pilihan": [
     "abstraksi, karena informasi yang tidak penting dihilangkan dari kegiatan",
     "pengenalan pola, karena setiap siswa melalui tahapan pemeriksaan yang sama",
     "dekomposisi, karena masalah besar dipecah sehingga tugas dapat dibagi dan diperiksa per bagian",
     "algoritma, karena kegiatan pemeriksaan disusun dalam urutan langkah",
     "berpikir kreatif, karena muncul beberapa alternatif solusi"
    ]
   },
   {
    "id": 2,
    "jenis": "pg",
    "pertanyaan": "Tindakan tenaga kefarmasian tersebut menunjukkan pemanfaatan pengenalan pola untuk …",
    "stimulus": "Seorang tenaga kefarmasian mencatat penjualan obat selama tiga tahun. Ia menemukan bahwa permintaan obat batuk dan pilek selalu naik pada awal musim hujan. Sebelum musim hujan berikutnya, ia menambah persediaan obat tersebut.",
    "pilihan": [
     "menyederhanakan data dengan membuang informasi yang tidak relevan",
     "memecah masalah persediaan obat menjadi bagian-bagian kecil",
     "menyusun urutan langkah pembelian obat ke distributor",
     "membuat prediksi berdasarkan keteraturan data sebelumnya",
     "mengevaluasi kesalahan pencatatan penjualan"
    ]
   },
   {
    "id": 3,
    "jenis": "pg",
    "pertanyaan": "Berdasarkan prinsip abstraksi, kelompok informasi yang paling tepat dipertahankan adalah …",
    "stimulus": "Perawat akan membuat denah jalur evakuasi pasien di sebuah klinik. Informasi yang tersedia: letak ruangan, pintu darurat, warna cat dinding, lokasi tabung pemadam api, jumlah kursi ruang tunggu, dan arah tangga.",
    "pilihan": [
     "letak ruangan, pintu darurat, lokasi tabung pemadam api, dan arah tangga",
     "letak ruangan, warna cat dinding, jumlah kursi ruang tunggu, dan arah tangga",
     "seluruh informasi, agar denah selengkap mungkin",
     "pintu darurat dan warna cat dinding saja, agar denah mudah dikenali",
     "jumlah kursi ruang tunggu, lokasi tabung pemadam api, dan warna cat dinding"
    ]
   },
   {
    "id": 4,
    "jenis": "pg",
    "pertanyaan": "Algoritma tersebut tidak menghasilkan keluaran yang benar. Perbaikan yang paling tepat adalah …",
    "stimulus": "Algoritma pencatatan suhu pasien:\n(1) Mulai.\n(2) Tampilkan status pasien.\n(3) Ukur suhu tubuh pasien.\n(4) Jika suhu ≥ 37,5 °C maka status = \"demam\", selain itu status = \"normal\".\n(5) Selesai.",
    "pilihan": [
     "menghapus langkah (2) karena tidak diperlukan",
     "memindahkan langkah (3) ke sebelum langkah (1)",
     "mengganti syarat pada langkah (4) menjadi suhu ≤ 37,5 °C",
     "menambahkan langkah (6) \"Ulangi dari langkah (1)\"",
     "memindahkan langkah (2) ke setelah langkah (4)"
    ]
   },
   {
    "id": 5,
    "jenis": "pg",
    "pertanyaan": "Analisis yang tepat terhadap flowchart tersebut adalah …",
    "stimulus": "Dalam flowchart pemeriksaan stok obat, langkah \"Apakah stok < 10?\" digambar dengan persegi panjang, sedangkan langkah \"Masukkan jumlah stok\" digambar dengan belah ketupat.",
    "pilihan": [
     "keduanya sudah benar karena bentuk simbol flowchart bebas dipilih",
     "\"Apakah stok < 10?\" seharusnya belah ketupat dan \"Masukkan jumlah stok\" seharusnya jajar genjang",
     "\"Apakah stok < 10?\" seharusnya jajar genjang dan \"Masukkan jumlah stok\" seharusnya persegi panjang",
     "keduanya seharusnya digambar dengan oval",
     "\"Apakah stok < 10?\" seharusnya oval dan \"Masukkan jumlah stok\" tetap belah ketupat"
    ]
   },
   {
    "id": 6,
    "jenis": "pg",
    "pertanyaan": "Keluaran pseudocode tersebut adalah …",
    "stimulus": "Deklarasi:\n  stok : integer\n  minimal : integer\nDeskripsi:\n  stok <- 25\n  minimal <- 30\n  stok <- stok + 10\n  IF stok >= minimal THEN\n    OUTPUT \"Stok aman\"\n  ELSE\n    OUTPUT \"Pesan ulang\"\n  END IF",
    "pilihan": [
     "\"Pesan ulang\"",
     "35",
     "\"Stok aman\"",
     "\"Stok aman\" dan \"Pesan ulang\"",
     "tidak ada keluaran"
    ]
   },
   {
    "id": 7,
    "jenis": "pg",
    "pertanyaan": "Tipe data yang paling tepat untuk keempat data tersebut secara berurutan adalah …",
    "stimulus": "Aplikasi data pasien klinik menyimpan: nama pasien, berat badan (misalnya 52,5 kg), jumlah kunjungan, dan status alergi obat (ya/tidak).",
    "pilihan": [
     "String, Integer, Integer, Char",
     "String, Real, Real, Boolean",
     "Char, Real, Real, String",
     "String, Real, Integer, Boolean",
     "String, Integer, Real, Boolean"
    ]
   },
   {
    "id": 8,
    "jenis": "pg",
    "pertanyaan": "Pernyataan yang tepat mengenai catatan dan hasil olahan tersebut adalah …",
    "stimulus": "Perawat mencatat tekanan darah 30 pasien setiap pagi. Catatan tersebut kemudian diolah menjadi pernyataan: \"6 dari 30 pasien memiliki tekanan darah di atas batas normal dan perlu dipantau.\"",
    "pilihan": [
     "catatan tekanan darah dan pernyataan akhir sama-sama data mentah",
     "catatan tekanan darah merupakan informasi karena berbentuk angka",
     "pernyataan akhir merupakan data kualitatif ordinal",
     "pernyataan akhir bukan informasi karena tidak disajikan dalam grafik",
     "pernyataan akhir merupakan informasi karena data telah diolah dan bermakna untuk menentukan tindakan"
    ]
   },
   {
    "id": 9,
    "jenis": "pg",
    "pertanyaan": "Pernyataan yang benar mengenai jenis data pada kuesioner tersebut adalah …",
    "stimulus": "Kuesioner kepuasan pelanggan apotek berisi: (1) jenis kelamin, (2) tingkat kepuasan (sangat puas, puas, cukup puas, tidak puas), (3) lama menunggu obat dalam menit, misalnya 12,75 menit, dan (4) jumlah jenis obat yang dibeli.",
    "pilihan": [
     "data (2) ordinal dan data (3) kontinu",
     "data (1) ordinal dan data (2) nominal",
     "data (3) diskrit dan data (4) kontinu",
     "data (1) nominal dan data (4) kontinu",
     "data (2) kuantitatif dan data (4) kualitatif"
    ]
   },
   {
    "id": 10,
    "jenis": "pg",
    "pertanyaan": "Evaluasi yang paling tepat terhadap kedua cara tersebut adalah …",
    "stimulus": "Petugas perpustakaan sekolah mencari satu judul buku di antara 20.000 buku yang sudah diurutkan berdasarkan abjad. Petugas A memeriksa buku satu per satu dari awal rak. Petugas B membuka bagian tengah, menentukan apakah judul yang dicari berada di bagian kiri atau kanan, lalu mengulangi cara itu pada bagian yang tersisa.",
    "pilihan": [
     "cara A lebih efisien karena tidak ada buku yang terlewat",
     "kedua cara sama efisien karena hasil akhirnya sama",
     "cara B hanya dapat dilakukan menggunakan komputer",
     "cara B lebih efisien karena jumlah buku yang diperiksa berkurang drastis pada data yang sudah terurut",
     "cara A lebih efisien karena langkahnya lebih sistematis"
    ]
   },
   {
    "id": 11,
    "jenis": "pg",
    "pertanyaan": "Sebagai siswa yang berpikir kritis, tindakan yang paling tepat adalah …",
    "stimulus": "Grup percakapan kelas menerima pesan berantai: \"Minum air rebusan daun X tiga kali sehari pasti menyembuhkan demam berdarah. Sebarkan!\"",
    "pilihan": [
     "meneruskan pesan agar teman-teman waspada",
     "memeriksa sumber dan bukti, lalu membandingkannya dengan informasi resmi dari tenaga kesehatan sebelum mempercayainya",
     "langsung mencoba ramuan tersebut untuk membuktikannya",
     "menghapus pesan tanpa memeriksanya karena semua pesan berantai pasti salah",
     "mempercayai pesan jika sudah banyak orang yang membagikannya"
    ]
   },
   {
    "id": 12,
    "jenis": "pg",
    "pertanyaan": "Langkah berpikir komputasional yang paling tepat dilakukan siswa berikutnya adalah …",
    "stimulus": "Seorang siswa membuat jadwal minum obat untuk neneknya pada pukul 06.00, 06.30, dan 07.00 agar tidak lupa. Setelah seminggu, neneknya merasa jadwal itu tidak nyaman, dan dokter menjelaskan bahwa obat tersebut seharusnya diminum setiap 8 jam.",
    "pilihan": [
     "mempertahankan jadwal karena sudah terlanjur dibuat",
     "menghapus jadwal agar nenek minum obat kapan saja",
     "mengevaluasi dan memperbaiki jadwal menjadi setiap 8 jam, misalnya pukul 06.00, 14.00, dan 22.00",
     "menambahkan alarm pada jadwal yang lama",
     "membuat jadwal baru secara acak setiap hari"
    ]
   },
   {
    "id": 13,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut berdasarkan pseudocode di atas.",
    "stimulus": "Judul: HitungTotalBayar\nDeklarasi:\n  harga : real\n  jumlah : integer\n  total : real\nDeskripsi:\n  INPUT harga\n  INPUT jumlah\n  total <- harga * jumlah\n  IF total > 100000 THEN\n    total <- total - 10000\n  END IF\n  OUTPUT total",
    "pernyataan": [
     "Jika harga 25000 dan jumlah 4, keluarannya adalah 100000.",
     "Jika harga 30000 dan jumlah 4, keluarannya adalah 120000.",
     "Variabel jumlah tepat bertipe integer karena jumlah barang berupa bilangan bulat."
    ]
   },
   {
    "id": 14,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sebuah flowchart pemeriksaan suhu siswa: Mulai → Input suhu → \"Apakah suhu ≥ 37,5 °C?\" → jika Ya: Output \"Rujuk ke UKS\"; jika Tidak: Output \"Boleh masuk kelas\" → Selesai.",
    "pernyataan": [
     "Langkah \"Input suhu\" digambarkan dengan simbol jajar genjang.",
     "Flowchart tersebut memiliki dua kemungkinan keluaran.",
     "Jika suhu siswa tepat 37,5 °C, keluarannya adalah \"Boleh masuk kelas\"."
    ]
   },
   {
    "id": 15,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sebuah apotek ingin mengurangi antrean. Tim melakukan: (a) membagi masalah menjadi penerimaan resep, penyiapan obat, dan pembayaran; (b) menemukan bahwa antrean selalu padat pukul 16.00–18.00; (c) hanya memakai data jam kedatangan dan lama layanan, serta mengabaikan warna seragam pegawai; (d) menyusun urutan langkah layanan yang baru.",
    "pernyataan": [
     "Tahap (b) merupakan penerapan pengenalan pola.",
     "Tahap (c) merupakan penerapan dekomposisi.",
     "Tahap (d) merupakan penerapan perancangan algoritma."
    ]
   },
   {
    "id": 16,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sebuah apotek mencatat data berikut: kode obat (misalnya A01 dan B02), jumlah tablet per strip, dan suhu penyimpanan obat dalam °C.",
    "pernyataan": [
     "Kode obat termasuk data kuantitatif karena memuat angka.",
     "Jumlah tablet per strip termasuk data diskrit.",
     "Suhu penyimpanan obat termasuk data kontinu."
    ]
   },
   {
    "id": 17,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Perhatikan beberapa sikap siswa dalam menyelesaikan masalah berikut.",
    "pernyataan": [
     "Perawat yang menanyakan riwayat alergi pasien sebelum memberikan obat, bukan menebak, menerapkan berpikir logis.",
     "Mengusulkan tiga cara berbeda untuk mengingatkan pasien minum obat merupakan contoh berpikir kreatif.",
     "Solusi yang benar tetapi memerlukan waktu dua kali lebih lama tetap dianggap paling efisien dalam berpikir komputasional."
    ]
   },
   {
    "id": 18,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap kegiatan dengan komponen berpikir komputasional yang diterapkan.",
    "kategori": [
     "Dekomposisi",
     "Pengenalan pola",
     "Abstraksi",
     "Algoritma"
    ],
    "item": [
     "Membagi persiapan bakti sosial kesehatan menjadi bidang pendaftaran, pemeriksaan, dan logistik",
     "Menyadari bahwa keluhan pusing pasien sering meningkat saat cuaca panas",
     "Membuat peta lokasi apotek yang hanya memuat jalan utama dan penanda penting",
     "Menuliskan enam langkah mencuci tangan secara berurutan",
     "Menemukan bahwa setiap resep selalu memuat nama pasien, nama obat, dosis, dan aturan pakai"
    ]
   },
   {
    "id": 19,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap data dengan jenis data yang tepat.",
    "kategori": [
     "Nominal",
     "Ordinal",
     "Diskrit",
     "Kontinu"
    ],
    "item": [
     "Golongan darah pasien (A, B, AB, O)",
     "Tingkat nyeri pasien: ringan, sedang, berat",
     "Jumlah pasien rawat inap hari ini",
     "Kadar gula darah 112,5 mg/dL",
     "Peringkat lomba cerdas cermat farmasi"
    ]
   },
   {
    "id": 20,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap potongan algoritma dengan bentuk penyajiannya.",
    "kategori": [
     "Bahasa natural",
     "Flowchart",
     "Pseudocode"
    ],
    "item": [
     "luas <- panjang * lebar",
     "Diagram dengan simbol belah ketupat dan garis panah",
     "1. Siapkan tensimeter. 2. Ukur tekanan darah. 3. Catat hasilnya.",
     "IF suhu >= 37.5 THEN OUTPUT \"Demam\" END IF",
     "Simbol oval bertuliskan \"Mulai\""
    ]
   },
   {
    "id": 21,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap data pada aplikasi apotek dengan tipe data yang paling tepat.",
    "kategori": [
     "Integer",
     "Real",
     "String",
     "Boolean",
     "Char"
    ],
    "item": [
     "Nama obat \"Paracetamol\"",
     "Jumlah tablet: 10",
     "Berat badan pasien 48,7 kg",
     "Status sudah membayar: TRUE",
     "Kode golongan obat: 'B'"
    ]
   },
   {
    "id": 22,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap simbol flowchart dengan fungsinya.",
    "kanan": [
     "Menandai awal dan akhir flowchart",
     "Menunjukkan pengolahan data atau perhitungan",
     "Mengambil keputusan berdasarkan kondisi dengan dua kemungkinan",
     "Memasukkan data atau menampilkan hasil",
     "Menunjukkan arah aliran dari satu simbol ke simbol lain"
    ],
    "kiri": [
     "Terminator",
     "Process",
     "Input/Output",
     "Decision"
    ]
   },
   {
    "id": 23,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap karakteristik berpikir komputasional dengan contoh penerapannya.",
    "kanan": [
     "Mengusulkan banyak ide untuk mengurangi penggunaan kertas di sekolah",
     "Menyusun tujuan, panitia, jadwal, perlengkapan, lalu mengevaluasi kegiatan",
     "Memeriksa pengumuman resmi sebelum mempercayai kabar sekolah diliburkan",
     "Mencari informasi penyebab siswa terlambat sebelum menarik kesimpulan",
     "Mencari penyebab internet laboratorium sering terputus, lalu merancang perbaikannya"
    ],
    "kiri": [
     "Berpikir logis",
     "Berpikir sistematis",
     "Berpikir kritis",
     "Berorientasi pada solusi"
    ]
   },
   {
    "id": 24,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap perintah pseudocode dengan fungsinya.",
    "kanan": [
     "Mengulang instruksi sebanyak jumlah tertentu",
     "Menampilkan hasil atau informasi kepada pengguna",
     "Menerima data yang dimasukkan pengguna",
     "Memilih tindakan berdasarkan kondisi tertentu",
     "Memberikan nilai kepada variabel"
    ],
    "kiri": [
     "INPUT",
     "OUTPUT",
     "<- (assignment)",
     "IF-THEN-ELSE"
    ]
   },
   {
    "id": 25,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap komponen berpikir komputasional dengan manfaat utamanya.",
    "kanan": [
     "Memusatkan perhatian pada informasi yang penting",
     "Membantu membuat prediksi dari keteraturan data atau kejadian",
     "Menghasilkan langkah konkret yang dapat dilaksanakan dan hasilnya konsisten",
     "Menjamin solusi pasti benar sehingga tidak perlu diuji",
     "Mempermudah pembagian tugas di dalam tim"
    ],
    "kiri": [
     "Dekomposisi",
     "Pengenalan pola",
     "Abstraksi",
     "Algoritma"
    ]
   }
  ]
 },
 "XI": {
  "kelas": "XI",
  "mapel": "Teknologi Informatika",
  "topik": "Informasi digital dan sistem operasi",
  "soal": [
   {
    "id": 1,
    "jenis": "pg",
    "pertanyaan": "Analisis yang tepat terhadap situasi tersebut adalah …",
    "stimulus": "Sebuah alat di ruang rawat merekam detak jantung pasien setiap menit. Sistem kemudian mengirim notifikasi ke ponsel perawat jaga: \"Detak jantung pasien kamar 3 berada di atas batas normal selama 15 menit.\"",
    "pilihan": [
     "notifikasi tersebut merupakan data karena berasal dari sensor",
     "rekaman detak jantung per menit sudah merupakan informasi karena tersimpan di komputer",
     "rekaman dan notifikasi sama-sama informasi karena berbentuk digital",
     "notifikasi tersebut merupakan informasi digital karena data telah diolah, bermakna, dan dikirim melalui perangkat elektronik",
     "notifikasi tersebut bukan informasi digital karena berbentuk teks"
    ]
   },
   {
    "id": 2,
    "jenis": "pg",
    "pertanyaan": "Situasi tersebut menggambarkan era perkembangan informasi dan kekurangannya, yaitu …",
    "stimulus": "Suatu masyarakat menyimpan pengetahuan tentang tanaman obat pada naskah yang disalin dengan tangan. Isi pengetahuan tersebut jarang berubah, tetapi jumlah salinannya sedikit dan penyebarannya lambat.",
    "pilihan": [
     "era lisan; informasi mudah berubah dari mulut ke mulut",
     "era tulisan; penyalinan manual membuat produksi dokumen lambat",
     "era percetakan; membutuhkan biaya percetakan",
     "era telekomunikasi; infrastrukturnya mahal",
     "era tulisan; pengetahuan tidak dapat diwariskan"
    ]
   },
   {
    "id": 3,
    "jenis": "pg",
    "pertanyaan": "Analisis kekurangan media tersebut dan solusi terbaik dari era digital adalah …",
    "stimulus": "Puskesmas mencetak 5.000 brosur jadwal imunisasi. Setelah brosur dibagikan, ternyata tanggal yang tercantum salah.",
    "pilihan": [
     "media era percetakan tidak dapat diperbarui setelah dicetak; versi digital dapat segera diperbarui dan disebarkan ulang",
     "media era tulisan membutuhkan kemampuan baca tulis; solusinya diumumkan melalui radio",
     "media era lisan mudah berubah; solusinya disampaikan dari mulut ke mulut",
     "biaya produksi era percetakan menurun; solusinya mencetak ulang 5.000 brosur",
     "era internet rawan hoaks; solusinya menutup akun media sosial puskesmas"
    ]
   },
   {
    "id": 4,
    "jenis": "pg",
    "pertanyaan": "Jenis informasi digital yang paling tepat digunakan beserta alasannya adalah …",
    "stimulus": "Siswa keperawatan ingin menjelaskan cara memasang manset tensimeter kepada adik kelas yang belajar mandiri di rumah. Gerakan tangan dan penjelasan lisan harus dapat diikuti secara bersamaan.",
    "pilihan": [
     "teks artikel, karena ukuran filenya kecil",
     "audio podcast, karena dapat didengarkan sambil beraktivitas",
     "gambar infografis, karena mudah dipahami dengan cepat",
     "voice note, karena terasa lebih personal",
     "video tutorial, karena menggabungkan gambar bergerak dan suara sehingga cocok menjelaskan proses"
    ]
   },
   {
    "id": 5,
    "jenis": "pg",
    "pertanyaan": "Masalah yang terjadi dan solusi yang paling tepat adalah …",
    "stimulus": "Seorang apoteker merekam penjelasan selama 40 menit tentang penggunaan antibiotik yang benar dan membagikannya sebagai podcast tanpa transkrip. Siswa kesulitan menemukan bagian yang membahas efek samping.",
    "pilihan": [
     "file audio terlalu besar; file perlu dikompres",
     "audio tidak dapat didengarkan sambil beraktivitas; ubah menjadi video",
     "audio sulit dicari bagian tertentunya tanpa transkrip; tambahkan transkrip atau penanda waktu",
     "audio tidak dapat diterjemahkan; ganti dengan gambar",
     "kualitas suara pasti buruk; rekam ulang di studio"
    ]
   },
   {
    "id": 6,
    "jenis": "pg",
    "pertanyaan": "Tantangan informasi digital yang paling tepat menggambarkan kasus tersebut adalah …",
    "stimulus": "Beredar foto antrean panjang di sebuah apotek dengan keterangan \"Stok obat X habis secara nasional hari ini\". Setelah ditelusuri, foto tersebut diambil tiga tahun lalu di negara lain.",
    "pilihan": [
     "pelanggaran hak cipta, karena foto tersebut milik orang lain",
     "kecanduan teknologi digital, karena banyak orang membagikannya",
     "phishing, karena bertujuan mencuri data pembaca",
     "informasi palsu, karena foto diambil dari konteks aslinya sehingga maknanya berubah",
     "keamanan data dan privasi, karena foto memuat wajah orang"
    ]
   },
   {
    "id": 7,
    "jenis": "pg",
    "pertanyaan": "Tindakan yang paling tepat dilakukan siswa adalah …",
    "stimulus": "Siswa menerima email: \"Akun e-learning Anda akan diblokir. Klik tautan berikut dan masukkan kata sandi dalam 1 jam.\" Alamat pengirim mirip dengan domain sekolah, tetapi berbeda satu huruf.",
    "pilihan": [
     "mengeklik tautan agar akun tidak diblokir",
     "tidak mengeklik tautan, memverifikasi ke admin sekolah melalui saluran resmi, lalu melaporkan email tersebut",
     "membalas email untuk meminta tambahan waktu",
     "meneruskan email ke teman sekelas dan meminta mereka mencoba tautannya",
     "mengganti kata sandi melalui tautan di email tersebut"
    ]
   },
   {
    "id": 8,
    "jenis": "pg",
    "pertanyaan": "Evaluasi yang paling tepat terhadap tindakan tersebut adalah …",
    "stimulus": "Seorang siswa mengunduh video edukasi cara mencuci tangan milik sebuah rumah sakit, menghapus logo pembuatnya, lalu mengunggah ulang video itu di akun kelasnya seolah-olah buatan sendiri.",
    "pilihan": [
     "diperbolehkan karena tujuannya untuk edukasi",
     "diperbolehkan asalkan video tidak diperjualbelikan",
     "termasuk phishing karena menyamar sebagai rumah sakit",
     "melanggar privasi karena memuat wajah perawat",
     "melanggar hak cipta; seharusnya membagikan tautan asli atau meminta izin dan mencantumkan sumber"
    ]
   },
   {
    "id": 9,
    "jenis": "pg",
    "pertanyaan": "Urutan alur perintah yang tepat pada peristiwa tersebut adalah …",
    "stimulus": "Seorang perawat menekan tombol Cetak pada aplikasi rekam medis, lalu printer mencetak laporan pasien.",
    "pilihan": [
     "Pengguna → Perangkat keras → Sistem operasi → Aplikasi",
     "Pengguna → Sistem operasi → Aplikasi → Perangkat keras",
     "Pengguna → Aplikasi → Sistem operasi → Perangkat keras",
     "Aplikasi → Pengguna → Perangkat keras → Sistem operasi",
     "Pengguna → Aplikasi → Perangkat keras → Sistem operasi"
    ]
   },
   {
    "id": 10,
    "jenis": "pg",
    "pertanyaan": "Komponen yang paling mungkin perlu dipasang adalah …",
    "stimulus": "Klinik membeli printer label obat yang baru. Printer sudah terhubung dengan kabel dan menyala, tetapi komputer tidak mengenali printer sehingga tidak dapat mencetak.",
    "pilihan": [
     "kernel yang baru",
     "file system yang baru",
     "user interface yang baru",
     "device driver printer",
     "aplikasi pemutar media"
    ]
   },
   {
    "id": 11,
    "jenis": "pg",
    "pertanyaan": "Analisis dan tindakan yang paling tepat adalah …",
    "stimulus": "Laptop siswa menjadi sangat lambat ketika browser dengan 30 tab, aplikasi video, aplikasi presentasi, dan unduhan file besar berjalan bersamaan.",
    "pilihan": [
     "sistem operasi harus membagi RAM dan prosesor ke banyak proses; menutup program yang tidak digunakan dapat mengurangi beban",
     "file system penuh; folder Dokumen harus dihapus",
     "driver keyboard rusak; driver harus dipasang ulang",
     "antarmuka GUI terlalu lambat; harus diganti dengan CLI",
     "kernel tidak berfungsi; laptop harus diganti"
    ]
   },
   {
    "id": 12,
    "jenis": "pg",
    "pertanyaan": "Jenis sistem operasi yang paling sesuai untuk perangkat tersebut adalah …",
    "stimulus": "Lemari pendingin vaksin di puskesmas dilengkapi perangkat yang membaca suhu dan mengirim peringatan otomatis jika suhu berada di luar 2–8 °C. Perangkat ini hanya menjalankan fungsi khusus tersebut.",
    "pilihan": [
     "sistem operasi desktop",
     "sistem operasi mobile",
     "sistem operasi embedded",
     "sistem operasi server",
     "tidak membutuhkan sistem operasi karena hanya berupa sensor"
    ]
   },
   {
    "id": 13,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Satu komputer di ruang farmasi digunakan oleh apoteker, asisten apoteker, dan siswa PKL.",
    "pernyataan": [
     "Setiap pengguna sebaiknya memiliki akun sendiri agar file dan hak aksesnya dapat diatur.",
     "Siswa PKL sebaiknya diberi hak akses yang sama dengan apoteker agar pekerjaan lebih cepat.",
     "Autentikasi dengan kata sandi merupakan salah satu mekanisme keamanan yang disediakan sistem operasi."
    ]
   },
   {
    "id": 14,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sekolah membuat poster digital berbentuk infografis tentang Gerakan Masyarakat Hidup Sehat.",
    "pernyataan": [
     "Infografis termasuk informasi gambar sehingga cocok menyampaikan informasi secara cepat dan menarik.",
     "Ukuran file infografis biasanya lebih kecil daripada teks dengan isi yang sama.",
     "Infografis dapat disalahgunakan jika diedit sehingga konteks aslinya berubah."
    ]
   },
   {
    "id": 15,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Perhatikan perbandingan beberapa era perkembangan informasi berikut.",
    "pernyataan": [
     "Pada era internet, kolaborasi secara daring mulai banyak dilakukan.",
     "Era digital ditandai dengan perangkat yang saling terhubung dan otomatisasi pekerjaan.",
     "Radio dan televisi tradisional merupakan ciri era internet karena dapat menjangkau wilayah yang luas."
    ]
   },
   {
    "id": 16,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan siswa tersebut.",
    "stimulus": "Seorang siswa menjelaskan komponen sistem operasi kepada temannya.",
    "pernyataan": [
     "Kernel merupakan bagian inti yang berhubungan dengan prosesor, memori, dan perangkat keras.",
     "Command prompt termasuk contoh user interface.",
     "System utility berfungsi sebagai penghubung khusus antara sistem operasi dan printer."
    ]
   },
   {
    "id": 17,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sekolah menyimpan seluruh video dan modul praktik keperawatan di layanan cloud storage.",
    "pernyataan": [
     "Siswa dapat mempelajari ulang materi yang belum dipahami secara berulang dari berbagai perangkat.",
     "Penyimpanan di cloud menghilangkan seluruh risiko keamanan data.",
     "Akun cloud sekolah perlu dilindungi karena data dapat disalahgunakan jika akun dicuri."
    ]
   },
   {
    "id": 18,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap contoh dengan era perkembangan informasinya.",
    "kategori": [
     "Era lisan",
     "Era percetakan",
     "Era telekomunikasi",
     "Era digital"
    ],
    "item": [
     "Resep ramuan tradisional diwariskan melalui cerita turun-temurun",
     "Koran harian memuat pengumuman jadwal vaksinasi",
     "Penyuluhan kesehatan disiarkan melalui radio",
     "Asisten virtual berbasis AI mengingatkan jadwal minum obat secara otomatis",
     "Buku panduan obat dicetak ribuan eksemplar"
    ]
   },
   {
    "id": 19,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap contoh dengan jenis informasi digitalnya.",
    "kategori": [
     "Teks",
     "Gambar",
     "Audio",
     "Video"
    ],
    "item": [
     "E-book farmakologi",
     "Podcast tentang kesehatan mental remaja",
     "Infografis langkah mencuci tangan",
     "Siaran langsung demonstrasi resusitasi jantung paru",
     "Pesan instan pengingat jadwal praktik"
    ]
   },
   {
    "id": 20,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap kasus dengan tantangan informasi digital yang paling sesuai.",
    "kategori": [
     "Informasi palsu",
     "Kejahatan siber",
     "Kecanduan teknologi",
     "Pelanggaran hak cipta"
    ],
    "item": [
     "Video lama dipotong lalu dibagikan dengan narasi baru yang menyesatkan",
     "Akun e-learning diambil alih setelah pemiliknya memasukkan kata sandi di situs tiruan",
     "Siswa tidak bisa berhenti membuka media sosial hingga larut malam",
     "Musik berhak cipta dipakai sebagai latar video tanpa memperhatikan ketentuan penggunaannya",
     "Penipuan jual beli alat kesehatan secara daring"
    ]
   },
   {
    "id": 21,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap perangkat dengan jenis sistem operasi yang digunakannya.",
    "kategori": [
     "Desktop",
     "Mobile",
     "Server",
     "Embedded"
    ],
    "item": [
     "Laptop administrasi apotek",
     "Smartphone perawat untuk melihat jadwal jaga",
     "Komputer pusat yang menyediakan layanan rekam medis bagi seluruh komputer rumah sakit",
     "Pompa infus digital yang hanya menjalankan fungsi khusus",
     "Tablet untuk edukasi pasien di ruang tunggu"
    ]
   },
   {
    "id": 22,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap fungsi sistem operasi dengan contoh situasinya.",
    "kanan": [
     "Memindahkan, mengganti nama, dan mencari dokumen resep",
     "Mengatur komunikasi komputer dengan scanner dan printer",
     "Mengatur penggunaan RAM ketika beberapa aplikasi dibuka bersamaan",
     "Menyediakan desktop, ikon, dan jendela agar pengguna mudah memberi perintah",
     "Membuat video edukasi kesehatan secara otomatis"
    ],
    "kiri": [
     "Mengelola file dan folder",
     "Mengelola memori",
     "Mengelola perangkat input dan output",
     "Menyediakan antarmuka pengguna"
    ]
   },
   {
    "id": 23,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap komponen sistem operasi dengan perannya.",
    "kanan": [
     "Aplikasi untuk mengetik dan mengolah dokumen",
     "Bagian inti yang mengelola sumber daya sistem",
     "Membantu sistem operasi berkomunikasi dengan perangkat keras tertentu",
     "Membantu pemeliharaan sistem, misalnya pencadangan data",
     "Mengatur cara file dan folder disimpan pada media penyimpanan"
    ],
    "kiri": [
     "Kernel",
     "Device driver",
     "File system",
     "System utility"
    ]
   },
   {
    "id": 24,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap jenis informasi digital dengan kekurangannya.",
    "kanan": [
     "Ukuran file besar dan streaming membutuhkan koneksi internet",
     "Konsep tertentu sulit dijelaskan dan kurang menarik",
     "Tidak dapat menampilkan informasi visual",
     "Tidak dapat disimpan di perangkat digital",
     "Dapat diedit sehingga konteks aslinya berubah"
    ],
    "kiri": [
     "Teks",
     "Gambar",
     "Audio",
     "Video"
    ]
   },
   {
    "id": 25,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap era perkembangan informasi dengan kekurangannya.",
    "kanan": [
     "Membutuhkan listrik dan rentan virus jika tidak dilindungi",
     "Informasi tidak dapat diperbarui setelah dicetak",
     "Informasi mudah berubah dan sangat bergantung pada daya ingat",
     "Infrastruktur mahal dan beberapa media bersifat satu arah",
     "Penyalinan dilakukan manual sehingga produksi dokumen lambat"
    ],
    "kiri": [
     "Era lisan",
     "Era tulisan",
     "Era telekomunikasi",
     "Era komputer"
    ]
   }
  ]
 },
 "XII": {
  "kelas": "XII",
  "mapel": "Teknologi Informatika",
  "topik": "Transformasi digital dan AI untuk produktivitas",
  "soal": [
   {
    "id": 1,
    "jenis": "pg",
    "pertanyaan": "Kegiatan apotek A, B, dan C secara berurutan merupakan contoh …",
    "stimulus": "Apotek A memindai resep kertas lama menjadi file PDF. Apotek B menggunakan aplikasi kasir untuk menghitung dan merekap penjualan. Apotek C membangun layanan konsultasi daring, pemesanan obat, pembayaran digital, dan analisis data pelanggan sehingga tercipta model layanan baru.",
    "pilihan": [
     "digitalisasi, digitasi, dan transformasi digital",
     "transformasi digital, digitalisasi, dan digitasi",
     "digitasi, transformasi digital, dan digitalisasi",
     "digitasi, digitalisasi, dan transformasi digital",
     "digitalisasi pada ketiga apotek"
    ]
   },
   {
    "id": 2,
    "jenis": "pg",
    "pertanyaan": "Teknologi yang paling tepat direkomendasikan adalah …",
    "stimulus": "Rumah sakit ingin memantau suhu lemari vaksin di 20 ruangan secara real time dan mengirim peringatan otomatis ke ponsel petugas jika suhu melewati batas aman.",
    "pilihan": [
     "Internet of Things, karena perangkat dengan sensor dapat terhubung ke internet untuk mengirim data dan memantau kondisi",
     "blockchain, karena data dicatat dalam blok yang saling terhubung",
     "virtual reality, karena petugas dapat melihat ruangan secara virtual",
     "augmented reality, karena menambahkan objek digital ke lingkungan nyata",
     "robotika, karena robot dapat memindahkan vaksin"
    ]
   },
   {
    "id": 3,
    "jenis": "pg",
    "pertanyaan": "Teknologi yang paling sesuai beserta alasannya adalah …",
    "stimulus": "Sekolah keperawatan ingin siswa berlatih penanganan pasien gawat darurat di ruang IGD tiruan yang sepenuhnya dibuat komputer, tanpa risiko bagi pasien sungguhan.",
    "pilihan": [
     "augmented reality, karena menambahkan objek digital ke lingkungan nyata",
     "mixed reality, karena hanya menampilkan filter kamera",
     "virtual reality, karena pengguna masuk ke lingkungan virtual yang dibuat komputer",
     "Internet of Things, karena perangkat terhubung ke internet",
     "cloud computing, karena materi pelatihan disimpan secara daring"
    ]
   },
   {
    "id": 4,
    "jenis": "pg",
    "pertanyaan": "Karakteristik big data yang paling perlu diperhatikan berdasarkan kalimat terakhir adalah …",
    "stimulus": "Data penjualan dari 1.000 apotek jaringan masuk setiap detik dalam bentuk transaksi, foto resep, dan ulasan pelanggan. Ternyata sebagian ulasan pelanggan dibuat oleh akun palsu.",
    "pilihan": [
     "volume",
     "velocity",
     "variety",
     "value",
     "veracity"
    ]
   },
   {
    "id": 5,
    "jenis": "pg",
    "pertanyaan": "Langkah yang paling tepat untuk mengurangi dampak kejadian tersebut adalah …",
    "stimulus": "Seorang apoteker menggunakan kata sandi yang sama untuk email, aplikasi stok obat, dan media sosial. Akun media sosialnya baru saja dibobol.",
    "pilihan": [
     "menghapus aplikasi stok obat dari komputer apotek",
     "mengganti kata sandi media sosial saja karena hanya akun itu yang dibobol",
     "menunggu sampai ada tanda akun lain ikut dibobol",
     "mengganti semua kata sandi dengan kata sandi kuat yang berbeda-beda dan mengaktifkan autentikasi multifaktor",
     "mematikan pembaruan perangkat lunak agar sistem tidak berubah"
    ]
   },
   {
    "id": 6,
    "jenis": "pg",
    "pertanyaan": "Aspek evaluasi teknologi yang paling bermasalah pada sistem tersebut adalah …",
    "stimulus": "Sebuah klinik memasang sistem antrean daring. Layanan memang menjadi lebih cepat, tetapi data pasien dapat dilihat oleh semua pegawai tanpa perlu login.",
    "pilihan": [
     "efektivitas",
     "efisiensi",
     "keamanan",
     "keberlanjutan",
     "inovasi"
    ]
   },
   {
    "id": 7,
    "jenis": "pg",
    "pertanyaan": "Kebutuhan yang termasuk kebutuhan nonfungsional adalah …",
    "stimulus": "Daftar kebutuhan aplikasi pengingat minum obat:\n(1) mengirim notifikasi sesuai jadwal;\n(2) mudah digunakan oleh lansia;\n(3) mencatat obat yang sudah diminum;\n(4) data hanya dapat diakses oleh pasien dan perawatnya.",
    "pilihan": [
     "(1) dan (3)",
     "(1) dan (2)",
     "(3) dan (4)",
     "(2) dan (4)",
     "(1), (2), dan (3)"
    ]
   },
   {
    "id": 8,
    "jenis": "pg",
    "pertanyaan": "Rekomendasi yang paling tepat berdasarkan analisis risiko adalah …",
    "stimulus": "Puskesmas di daerah terpencil akan menggunakan aplikasi absensi pegawai berbasis internet, padahal koneksi internet di wilayah tersebut sering terputus.",
    "pilihan": [
     "membatalkan seluruh rencana digitalisasi",
     "menyediakan mekanisme pencatatan sementara yang disinkronkan ketika koneksi kembali normal",
     "tetap menggunakan aplikasi tanpa perubahan apa pun",
     "mengganti dengan sistem biometrik tanpa menghitung biaya",
     "meminta pegawai melakukan absensi melalui media sosial"
    ]
   },
   {
    "id": 9,
    "jenis": "pg",
    "pertanyaan": "Aspek kelayakan yang paling tidak terpenuhi adalah …",
    "stimulus": "Sebuah apotek kecil berencana membeli robot penyiapan obat seharga ratusan juta rupiah. Apotek tersebut hanya melayani sekitar 30 resep per hari, dan pegawainya belum pernah dilatih menggunakan robot.",
    "pilihan": [
     "kelayakan teknis dan etis",
     "kelayakan keamanan dan etis",
     "kelayakan jangka panjang saja",
     "semua kelayakan terpenuhi karena teknologinya canggih",
     "kelayakan ekonomi dan operasional"
    ]
   },
   {
    "id": 10,
    "jenis": "pg",
    "pertanyaan": "Rumusan rekomendasi yang paling berkualitas adalah …",
    "stimulus": "Sekolah meminta tim siswa membuat rekomendasi sistem absensi digital.",
    "pilihan": [
     "\"Gunakan aplikasi X karena paling populer saat ini.\"",
     "\"Gunakan teknologi paling canggih agar sekolah tidak tertinggal.\"",
     "\"Gunakan aplikasi absensi digital karena mengurangi rekap manual dan mempercepat laporan, disertai pengaturan hak akses, pencadangan data, pelatihan pengguna, dan cara cadangan saat internet terputus.\"",
     "\"Gunakan aplikasi X karena fiturnya paling banyak.\"",
     "\"Tidak perlu teknologi karena cara manual sudah biasa dilakukan.\""
    ]
   },
   {
    "id": 11,
    "jenis": "pg",
    "pertanyaan": "Sikap yang paling tepat adalah …",
    "stimulus": "Siswa farmasi meminta chatbot AI menjelaskan aturan pakai suatu obat untuk anak. Chatbot memberikan jawaban yang terdengar meyakinkan, tetapi angkanya berbeda dengan brosur resmi obat tersebut.",
    "pilihan": [
     "mengikuti jawaban chatbot karena AI dilatih dengan banyak data",
     "memverifikasi ke sumber resmi dan tenaga kesehatan, karena AI dapat menghasilkan informasi keliru dan membutuhkan pengawasan manusia",
     "tidak menggunakan teknologi AI untuk keperluan apa pun",
     "merata-ratakan angka dari chatbot dan brosur",
     "bertanya ulang ke chatbot sampai jawabannya sama dengan brosur, lalu menggunakannya tanpa pengecekan lain"
    ]
   },
   {
    "id": 12,
    "jenis": "pg",
    "pertanyaan": "Penyebab dan solusi yang paling tepat adalah …",
    "stimulus": "Model AI pendeteksi penyakit kulit dilatih hampir seluruhnya dengan foto kulit berwarna terang. Ketika digunakan di daerah yang sebagian besar warganya berkulit gelap, ketepatan hasilnya menurun.",
    "pilihan": [
     "AI tidak mampu mengenali gambar; ganti dengan masukan teks",
     "koneksi internet lambat; tingkatkan kecepatan internet",
     "AI tidak memiliki pengalaman manusia; masalah ini tidak dapat diperbaiki",
     "data latih terlalu banyak; kurangi jumlah data latih",
     "data latih tidak representatif sehingga terjadi bias; tambahkan data latih yang lebih beragam"
    ]
   },
   {
    "id": 13,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sebuah apotek menggunakan AI untuk memprediksi kebutuhan stok obat, menjawab pertanyaan pelanggan melalui chatbot, dan membaca resep tulisan tangan.",
    "pernyataan": [
     "Prediksi stok dari AI menjamin bahwa permintaan obat pasti terjadi.",
     "Chatbot tersebut memanfaatkan kemampuan AI dalam memproses bahasa alami.",
     "Hasil pembacaan resep oleh AI tetap perlu diperiksa apoteker karena berdampak pada keselamatan pasien."
    ]
   },
   {
    "id": 14,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Guru dan siswa keperawatan menggunakan layanan cloud untuk menyusun laporan kasus secara bersama-sama.",
    "pernyataan": [
     "Cloud memungkinkan beberapa orang bekerja pada satu dokumen dari perangkat yang berbeda.",
     "Kapasitas penyimpanan cloud tidak dapat ditambah maupun dikurangi.",
     "Untuk mengakses cloud tetap diperlukan jaringan."
    ]
   },
   {
    "id": 15,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Perhatikan peluang dan tantangan transformasi digital di dunia kesehatan dan dunia kerja.",
    "pernyataan": [
     "Munculnya profesi data analyst dan cybersecurity specialist merupakan peluang transformasi digital.",
     "Kesenjangan digital terjadi karena tidak semua masyarakat memiliki perangkat, akses internet, dan kemampuan digital.",
     "Otomatisasi hanya menghilangkan pekerjaan tanpa menciptakan pekerjaan baru."
    ]
   },
   {
    "id": 16,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Sebuah perusahaan farmasi ingin melacak rantai pasok vaksin dari pabrik hingga puskesmas sehingga catatannya tidak mudah dimanipulasi.",
    "pernyataan": [
     "Blockchain sesuai karena data dicatat secara terdistribusi dalam blok-blok yang saling terhubung.",
     "Pada blockchain, perubahan data dibuat sulit dilakukan secara sembarangan.",
     "Blockchain hanya dapat digunakan untuk aset kripto sehingga tidak cocok untuk kasus ini."
    ]
   },
   {
    "id": 17,
    "jenis": "bs",
    "pertanyaan": "Tentukan benar atau salah setiap pernyataan berikut.",
    "stimulus": "Seorang siswa menulis perintah kepada AI: \"Buatkan materi.\" Hasil yang diperoleh tidak sesuai dengan harapannya.",
    "pernyataan": [
     "Perintah tersebut terlalu umum sehingga AI berpotensi salah memahami maksud pengguna.",
     "Menambahkan topik, sasaran pembaca, dan format yang diinginkan dapat membantu AI memberikan hasil yang sesuai.",
     "AI selalu memahami maksud pengguna seperti manusia, sehingga perintah singkat sudah cukup."
    ]
   },
   {
    "id": 18,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap kegiatan dengan istilah yang tepat.",
    "kategori": [
     "Digitasi",
     "Digitalisasi",
     "Transformasi digital"
    ],
    "item": [
     "Memindai kartu stok obat berbahan kertas menjadi file PDF",
     "Mengubah rekaman kaset penyuluhan kesehatan menjadi file audio",
     "Perawat mencatat tanda vital di aplikasi yang menghitung dan merekap secara otomatis",
     "Rumah sakit membangun ekosistem telemedisin, rekam medis elektronik, dan analisis data pasien",
     "Guru memasukkan nilai ke aplikasi yang langsung membuat laporan"
    ]
   },
   {
    "id": 19,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap penerapan dengan teknologi digital yang digunakan.",
    "kategori": [
     "Artificial Intelligence",
     "Internet of Things",
     "Cloud computing",
     "Big Data"
    ],
    "item": [
     "Smartwatch pasien mengirim data detak jantung ke perawat",
     "Aplikasi memberi rekomendasi berdasarkan keluhan yang diketik pengguna",
     "File laporan praktik disimpan daring dan dapat dibuka dari laptop maupun ponsel",
     "Analisis jutaan transaksi apotek untuk melihat tren penyakit musiman",
     "Sensor gudang obat mengirim data kelembapan ruangan melalui internet"
    ]
   },
   {
    "id": 20,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap pertanyaan evaluasi dengan aspek evaluasi teknologi digital yang sesuai.",
    "kategori": [
     "Efektivitas",
     "Efisiensi",
     "Keamanan",
     "Etika",
     "Keberlanjutan"
    ],
    "item": [
     "Apakah rekap stok yang semula 30 menit dapat menjadi 5 menit?",
     "Apakah aplikasi benar-benar menurunkan kesalahan pemberian obat?",
     "Siapa saja yang dapat membuka data rekam medis?",
     "Apakah foto pasien dipublikasikan tanpa persetujuan?",
     "Berapa konsumsi energi dan limbah elektronik perangkat dalam lima tahun?"
    ]
   },
   {
    "id": 21,
    "jenis": "cocok",
    "pertanyaan": "Cocokkan setiap pertanyaan analisis dengan jenis kelayakan yang sesuai.",
    "kategori": [
     "Kelayakan teknis",
     "Kelayakan ekonomi",
     "Kelayakan operasional",
     "Kelayakan etis"
    ],
    "item": [
     "Apakah jaringan dan perangkat klinik mampu menjalankan sistem baru?",
     "Apakah biaya penerapan sebanding dengan manfaat yang diperoleh?",
     "Apakah perawat mampu menggunakan sistem setelah pelatihan singkat?",
     "Apakah sistem menghormati privasi dan hak pasien?",
     "Apakah klinik sanggup membayar biaya langganan tahunan?"
    ]
   },
   {
    "id": 22,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap ancaman digital dengan contoh kasusnya.",
    "kanan": [
     "Laporan dikirim melalui layanan cloud resmi milik sekolah",
     "Program jahat masuk ke komputer dan mengganggu kerja sistem",
     "Email palsu mengatasnamakan rumah sakit meminta kata sandi akun",
     "Data pasien dikunci pelaku yang kemudian meminta tebusan",
     "Data pribadi pasien tersebar dan dapat diakses publik"
    ],
    "kiri": [
     "Phishing",
     "Malware",
     "Ransomware",
     "Kebocoran data"
    ]
   },
   {
    "id": 23,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap teknologi dengan contoh penerapannya.",
    "kanan": [
     "Mesin mengemas obat secara otomatis di pabrik farmasi",
     "Transaksi dicatat dalam blok-blok terdistribusi yang saling terhubung",
     "Model 3D organ tubuh ditampilkan di atas meja nyata melalui kamera ponsel",
     "Siswa masuk ke ruang operasi virtual yang sepenuhnya dibuat komputer",
     "Objek virtual berinteraksi dengan lingkungan nyata secara lebih kompleks"
    ],
    "kiri": [
     "Virtual Reality (VR)",
     "Augmented Reality (AR)",
     "Mixed Reality (MR)",
     "Robotika dan otomatisasi"
    ]
   },
   {
    "id": 24,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap langkah analisis penerapan teknologi dengan contohnya.",
    "kanan": [
     "Membeli perangkat termahal agar sekolah terlihat modern",
     "Disarankan memakai aplikasi absensi karena mempercepat laporan, disertai pelatihan dan pencadangan data",
     "Pilihan yang tersedia: formulir digital, aplikasi absensi, atau biometrik",
     "Rekap absensi manual lambat dan sering terjadi kesalahan",
     "Sistem harus dapat mencatat kehadiran dan menghasilkan laporan"
    ],
    "kiri": [
     "Mengidentifikasi masalah",
     "Mengidentifikasi kebutuhan",
     "Menentukan alternatif teknologi",
     "Menyusun rekomendasi"
    ]
   },
   {
    "id": 25,
    "jenis": "jodoh",
    "pertanyaan": "Jodohkan setiap batasan kemampuan AI dengan contoh kasusnya.",
    "kanan": [
     "Rekomendasi lowongan kerja hanya muncul untuk satu kelompok karena data latihnya timpang",
     "Chatbot menyebutkan judul jurnal yang ternyata tidak pernah ada",
     "AI salah memahami perintah \"buatkan ringkasan\" karena tidak disebutkan dokumen mana",
     "Prediksi stok kurang tepat karena data penjualan enam bulan hilang",
     "AI menjadi lelah setelah bekerja terlalu lama"
    ],
    "kiri": [
     "Tidak selalu menghasilkan informasi yang benar",
     "Bergantung pada kualitas data",
     "Dapat menghasilkan bias",
     "Memiliki keterbatasan konteks"
    ]
   }
  ]
 }
};
