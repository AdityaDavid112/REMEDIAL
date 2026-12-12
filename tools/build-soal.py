"""Membuat file soal untuk website dan file kunci jawaban untuk Google Apps Script.

Sumber: rahasia/kelas-x.json, rahasia/kelas-xi.json, rahasia/kelas-xii.json
        (berisi soal beserta kunci jawaban; folder rahasia/ tidak ikut diunggah ke GitHub)

Hasil:
  assets/bank-soal.js  -> soal TANPA kunci jawaban, dipakai website
  rahasia/Kunci.gs     -> kunci jawaban, ditempel ke proyek Google Apps Script

Jalankan setiap kali soal diubah:
    python3 tools/build-soal.py
"""
import json
import os

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAHASIA = os.path.join(AKAR, "rahasia")
TOPIK = {
    "X": "Berpikir komputasional, algoritma, analisis data",
    "XI": "Informasi digital dan sistem operasi",
    "XII": "Transformasi digital dan AI untuk produktivitas",
}


def olah(data):
    """Memisahkan soal (untuk website) dari kunci jawaban (untuk server)."""
    kelas = data["kelas"]
    soal = {"kelas": kelas, "mapel": data["mapel"], "topik": TOPIK.get(kelas, ""), "soal": []}
    kunci = {"mapel": data["mapel"], "soal": []}
    for nomor, s in enumerate(data["soal"], 1):
        t = {"id": nomor, "jenis": s["jenis"], "pertanyaan": s["pertanyaan"]}
        if s.get("stimulus"):
            t["stimulus"] = s["stimulus"]
        if s["jenis"] == "pg":
            t["pilihan"] = s["pilihan"]
            k = s["jawaban"]
        elif s["jenis"] == "bs":
            t["pernyataan"] = [p["teks"] for p in s["pernyataan"]]
            k = [1 if p["benar"] else 0 for p in s["pernyataan"]]
        elif s["jenis"] == "cocok":
            t["kategori"] = s["kategori"]
            t["item"] = [it["teks"] for it in s["item"]]
            k = [it["kategori"] for it in s["item"]]
        elif s["jenis"] == "jodoh":
            t["kanan"] = s["kanan"]
            t["kiri"] = [it["teks"] for it in s["kiri"]]
            k = [it["jawaban"] for it in s["kiri"]]
        else:
            raise ValueError(f"Jenis soal tidak dikenal: {s['jenis']} (kelas {kelas} no. {nomor})")
        soal["soal"].append(t)
        kunci["soal"].append({"jenis": s["jenis"], "k": k})
    return soal, kunci


def main():
    bank, kunci = {}, {}
    for nama in ["kelas-x", "kelas-xi", "kelas-xii"]:
        with open(os.path.join(RAHASIA, nama + ".json"), encoding="utf-8") as f:
            data = json.load(f)
        bank[data["kelas"]], kunci[data["kelas"]] = olah(data)

    with open(os.path.join(AKAR, "assets", "bank-soal.js"), "w", encoding="utf-8") as f:
        f.write("/* Dibuat otomatis oleh tools/build-soal.py. Jangan diubah langsung.\n"
                "   File ini sengaja tidak berisi kunci jawaban: penilaian dilakukan di Google Apps Script. */\n"
                "window.BANK_SOAL = " + json.dumps(bank, ensure_ascii=False, indent=1) + ";\n")

    with open(os.path.join(RAHASIA, "Kunci.gs"), "w", encoding="utf-8") as f:
        f.write("/**\n * KUNCI JAWABAN REMEDIAL PSAS (RAHASIA)\n"
                " * Dibuat otomatis oleh tools/build-soal.py. Jangan dibagikan ke siswa.\n"
                " * Tempel seluruh isi file ini ke file Kunci.gs di proyek Google Apps Script.\n"
                " * Nomor soal = urutan di daftar (soal pertama = nomor 1).\n"
                " * pg: nomor pilihan benar (0 = pilihan pertama). bs: 1 = Benar, 0 = Salah.\n"
                " * cocok: nomor kategori. jodoh: nomor pasangan di daftar kanan.\n */\n"
                "var KUNCI = " + json.dumps(kunci, ensure_ascii=False, separators=(",", ":")) + ";\n")

    print("Selesai:", {k: len(v["soal"]) for k, v in bank.items()})


if __name__ == "__main__":
    main()
