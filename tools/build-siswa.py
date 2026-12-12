"""Membuat assets/daftar-siswa.js dari file nilai rapor di rahasia/nilai-rapor/*.xlsx.

Hanya nama siswa dan kelas yang diambil. NIS dan nilai tidak ikut ke website.
Jalankan setiap kali daftar siswa berubah:
    python3 tools/build-siswa.py
"""
import glob
import json
import os

import openpyxl

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URUTAN = ["X Farmasi", "X Keperawatan", "XI Farmasi", "XI Keperawatan", "XII Farmasi", "XII Keperawatan"]


def baca(berkas):
    ws = openpyxl.load_workbook(berkas, data_only=True).worksheets[0]
    kelas, nama, kolom_nama = None, [], None
    for baris in ws.iter_rows(values_only=True):
        sel = [c for c in baris]
        isi = [c for c in sel if c not in (None, "")]
        if isi and isi[0] == "Kelas" and len(isi) > 1:
            kelas = str(isi[1]).lstrip(": ").strip()
        elif "Nama Siswa" in sel:
            kolom_nama = sel.index("Nama Siswa")
        elif kolom_nama is not None and isinstance(sel[0], (int, float)) and sel[kolom_nama]:
            nama.append(" ".join(str(sel[kolom_nama]).split()))
    if not kelas or not nama:
        raise ValueError(f"Kelas atau daftar nama tidak ditemukan di {berkas}")
    return kelas, nama


def main():
    daftar = {}
    for berkas in glob.glob(os.path.join(AKAR, "rahasia", "nilai-rapor", "*.xlsx")):
        kelas, nama = baca(berkas)
        daftar.setdefault(kelas, []).extend(nama)
    hasil = {k: sorted(set(daftar[k]), key=str.lower) for k in sorted(daftar, key=lambda k: URUTAN.index(k) if k in URUTAN else 99)}
    with open(os.path.join(AKAR, "assets", "daftar-siswa.js"), "w", encoding="utf-8") as f:
        f.write("/* Dibuat otomatis oleh tools/build-siswa.py dari file nilai rapor. Jangan diubah langsung. */\n"
                "window.DAFTAR_SISWA = " + json.dumps(hasil, ensure_ascii=False, indent=1) + ";\n")
    print("Selesai:", {k: len(v) for k, v in hasil.items()}, "total", sum(len(v) for v in hasil.values()))


if __name__ == "__main__":
    main()
