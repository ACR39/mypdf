#!/usr/bin/env python3
"""Uji otomatis semua alat MY PDF di Chromium.
Pakai: pip install playwright pypdf reportlab pillow python-docx && playwright install chromium
       python3 tests/uji_alat.py [nama_alat ...]"""
import functools, http.server, io, os, sys, tempfile, threading, zipfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from pypdf import PdfReader
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from docx import Document
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
TMP = Path(tempfile.mkdtemp())

def buat():
    f = ImageFont.load_default(size=70)
    foto = Image.new("RGB", (1240, 1754), "white"); d = ImageDraw.Draw(foto)
    d.text((100, 200), "LAPORAN KEGIATAN HARIAN", font=f, fill="black"); d.rectangle((100, 500, 700, 900), fill=(30, 90, 200))
    foto.save(TMP / "foto.jpg"); foto.save(TMP / "pindai.pdf", resolution=150)
    def pdf(nama, teks3):
        c = canvas.Canvas(str(TMP / nama), pagesize=A4); c.setTitle("Judul Lama")
        c.setFont("Helvetica", 24); c.drawString(72, 750, "Halaman satu faktur"); c.drawImage(str(TMP / "foto.jpg"), 72, 300, 200, 283)
        c.acroForm.textfield(name="nama", x=72, y=200, width=200, height=20); c.showPage()
        c.showPage()  # halaman kosong
        c.setFont("Helvetica", 24); c.drawString(72, 750, teks3); c.showPage(); c.save()
    pdf("a.pdf", "Halaman tiga penutup"); pdf("b.pdf", "Halaman tiga sudah diubah")
    # halaman 1 bertautan ke halaman 2 yang rahasia: isinya tidak boleh ikut terbawa
    c = canvas.Canvas(str(TMP / "jebak.pdf"), pagesize=A4)
    c.drawString(72, 750, "Daftar isi"); c.linkRect("", "h2", (72, 740, 300, 765)); c.showPage()
    c.bookmarkPage("h2"); c.drawString(72, 750, "RAHASIA123"); c.showPage(); c.save()
    w = Document(); w.add_heading("Notula Rapat", 1); w.add_paragraph("Isi paragraf uji."); w.save(TMP / "n.docx")

def teks(b): return " ".join(p.extract_text() for p in PdfReader(io.BytesIO(b)).pages)
def hal(b): return len(PdfReader(io.BytesIO(b)).pages)
def cek(syarat, pesan):
    if not syarat: raise AssertionError(pesan)

def bersih(b):
    r = PdfReader(io.BytesIO(b))
    for n in range(1, r.trailer["/Size"]):
        o = r.get_object(n)
        data = o.get_data() if hasattr(o, "get_data") else b""
        cek(b"RAHASIA123" not in data and b"RAHASIA123".hex().upper().encode() not in data, "teks rahasia masih ada di berkas")

def sensor_hal2(pg):
    pg.locator("button", has_text="▶").first.click(); pg.wait_for_timeout(2000); seret(pg, pg.locator("main img:visible").last)

def seret(pg, loc):
    loc.scroll_into_view_if_needed(); b = loc.bounding_box()
    pg.mouse.move(b["x"] + b["width"] * .1, b["y"] + b["height"] * .05); pg.mouse.down()
    pg.mouse.move(b["x"] + b["width"] * .8, b["y"] + b["height"] * .6, steps=8); pg.mouse.up()

# alat: (judul, berkas, persiapan, pemeriksaan(hasil))
def isi(sel, v): return lambda pg: pg.fill(sel, v)
def tandatangan(pg):
    seret(pg, pg.locator("#sgC")); pg.wait_for_timeout(800)
def tambahteks(pg):
    pg.fill("#txT", "TEKSBARU"); pg.locator("#opts button", has_text="Tambah").first.click()
ALAT = {
 "merge":   ("Gabung", ["a.pdf", "b.pdf"], None, lambda r: cek(hal(r[0][1]) == 6, "harus 6 halaman")),
 "split":   ("Pisah", "a.pdf", lambda pg: pg.locator("#opts input[type=text]").first.fill("3"), lambda r: cek("penutup" in teks(r[0][1]) and hal(r[0][1]) == 1, "halaman 3 saja")),
 "compress":("Kompres", "a.pdf", None, lambda r: cek(hal(r[0][1]) == 3 and "faktur" in teks(r[0][1]), "isi hilang")),
 "wm":      ("Watermark", "a.pdf", None, lambda r: cek(hal(r[0][1]) == 3, "halaman")),
 "num":     ("Nomor Halaman", "a.pdf", None, lambda r: cek(len(teks(r[0][1])) > len(teks((TMP / "a.pdf").read_bytes())), "nomor tidak ada")),
 "sign":    ("Tanda Tangan", "a.pdf", tandatangan, lambda r: cek(hal(r[0][1]) == 3 and len(PdfReader(io.BytesIO(r[0][1])).pages[2].images) == 1, "gambar ttd tidak ada")),
 "meta":    ("Metadata", "a.pdf", isi("#mtT", "Judul Baru"), lambda r: cek(PdfReader(io.BytesIO(r[0][1])).metadata.title == "Judul Baru", "judul")),
 "crop":    ("Potong", "a.pdf", isi("#cpT", "10"), lambda r: cek(float(PdfReader(io.BytesIO(r[0][1])).pages[0].cropbox.height) < 800, "cropbox")),
 "red":     ("Sensor", "a.pdf", lambda pg: seret(pg, pg.locator("main img:visible").last), lambda r: cek("faktur" not in teks(r[0][1]) and "penutup" in teks(r[0][1]), "teks sensor masih ada")),
 "nup":     ("Banyak per Lembar", "a.pdf", None, lambda r: cek(hal(r[0][1]) == 1, "harus 1 lembar")),
 "hf":      ("Header & Footer", "a.pdf", lambda pg: pg.locator("#opts input[type=text]").first.fill("KEPALA"), lambda r: cek("KEPALA" in teks(r[0][1]), "header")),
 "blank":   ("Hapus Halaman Kosong", "a.pdf", None, lambda r: cek(hal(r[0][1]) == 2, "harus 2 halaman")),
 "order":   ("Atur Halaman", "a.pdf", lambda pg: pg.click('button[aria-label="Hapus halaman 2"]'), lambda r: cek(hal(r[0][1]) == 2, "harus 2 halaman")),
 "resz":    ("Ubah Ukuran Halaman", "a.pdf", None, lambda r: cek(hal(r[0][1]) == 3, "halaman")),
 "form":    ("Isi Formulir", "a.pdf", lambda pg: pg.locator("main input[type=text]:visible").first.fill("Budi"), lambda r: cek(PdfReader(io.BytesIO(r[0][1])).get_fields()["nama"].value == "Budi", "isian")),
 "info":    ("Info & Cari Teks", "a.pdf", isi("#inQ", "faktur"), None),
 "cln":     ("Bersihkan PDF", "a.pdf", None, lambda r: cek(not (PdfReader(io.BytesIO(r[0][1])).metadata or {}).get("/Title"), "metadata masih ada")),
 "addt":    ("Tambah Teks", "a.pdf", tambahteks, lambda r: cek("TEKSBARU" in teks(r[0][1]), "teks")),
 "bw":      ("Hitam Putih", "a.pdf", None, lambda r: cek(hal(r[0][1]) == 3, "halaman")),
 "tidy":    ("Rapikan Hasil Pindai", "pindai.pdf", None, lambda r: cek(hal(r[0][1]) == 1, "halaman")),
 "cmp":     ("Bandingkan PDF", ["a.pdf", "b.pdf"], None, lambda r: cek(hal(r[0][1]) >= 1, "hasil kosong")),
 "i2p":     ("Gambar ke PDF", ["foto.jpg", "foto.jpg"], None, lambda r: cek(hal(r[0][1]) == 2, "harus 2 halaman")),
 "txt":     ("PDF ke Teks", "a.pdf", None, lambda r: cek("penutup" in r[0][1].decode("utf-8-sig"), "teks")),
 "scan":    ("Pindai (Kamera)", "foto.jpg", None, lambda r: cek(hal(r[0][1]) == 1, "halaman")),
 "exi":     ("Ekstrak Gambar", "a.pdf", None, lambda r: cek(Image.open(io.BytesIO(r[0][1])).width > 64, "gambar")),
 "ocr":     ("OCR", "pindai.pdf", None, lambda r: cek("LAPORAN" in teks(r[0][1]).upper(), "teks OCR")),
 "p2w":     ("PDF ke Word", "a.pdf", None, lambda r: cek(b"penutup" in zipfile.ZipFile(io.BytesIO(r[0][1])).read("word/document.xml"), "teks")),
 "w2p":     ("Word ke PDF", "n.docx", None, lambda r: cek("Notula" in teks(r[0][1]), "teks")),
 "img":     ("PDF ke Gambar", "a.pdf", None, lambda r: cek(len(r) == 3 and Image.open(io.BytesIO(r[0][1])).width > 500, "3 gambar")),
 "bocor-sensor": ("Sensor", "jebak.pdf", sensor_hal2, lambda r: bersih(r[0][1])),
 "bocor-pisah":  ("Pisah", "jebak.pdf", lambda pg: pg.locator("#opts input[type=text]").first.fill("1"), lambda r: bersih(r[0][1])),
 "bocor-atur":   ("Atur Halaman", "jebak.pdf", lambda pg: pg.click('button[aria-label="Hapus halaman 2"]'), lambda r: bersih(r[0][1])),
}
GRUP_KONVERSI = {"i2p", "txt", "scan", "exi", "ocr", "p2w", "w2p", "img"}

class Diam(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".mjs": "text/javascript"}
    def log_message(self, *a): pass

def main():
    buat()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Diam, directory=os.environ.get("SITUS", str(ROOT))))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{srv.server_port}/"
    pilih = sys.argv[1:] or list(ALAT); gagal = []
    with sync_playwright() as p:
        br = p.chromium.launch()
        for k in pilih:
            judul, berkas, siap, periksa = ALAT[k]
            pg = br.new_page(viewport={"width": 1280, "height": 900}); salah = []
            pg.on("pageerror", lambda e: salah.append(str(e)))
            try:
                pg.goto(url); pg.wait_for_function("!!window.__ocrLoad && !!window.pdfjsLib")
                pg.click("#bConv" if k in GRUP_KONVERSI else "#bOrg")
                pg.locator("#tools button", has_text=judul).first.click()
                pg.set_input_files("#fi", [str(TMP / x) for x in ([berkas] if isinstance(berkas, str) else berkas)])
                pg.wait_for_timeout(2500)
                if siap: siap(pg)
                pg.locator("#go").click(timeout=8000)
                if k == "info":
                    pg.wait_for_function("/faktur/i.test(document.querySelector('#inOut').innerText)", timeout=30000)
                    cek("faktur" in pg.inner_text("#inOut").lower(), "hasil cari: " + pg.inner_text("#inOut")[-400:].replace("\n", " / "))
                else:
                    pg.wait_for_selector("#res:not([hidden])", timeout=120000)
                    hasil = []
                    for t in pg.locator("#resList button", has_text="Simpan").all():
                        with pg.expect_download() as d: t.click()
                        hasil.append((d.value.suggested_filename, Path(d.value.path()).read_bytes()))
                    periksa(hasil)
                cek(not salah, "error JavaScript: " + salah[0] if salah else "")
                print(f"LULUS  {k:12} {judul}", flush=True)
            except Exception as e:
                st = pg.locator("#st").inner_text()[:150]
                gagal.append(k); print(f"GAGAL  {k:12} {judul}: {str(e).splitlines()[0][:200]} | status: {st}", flush=True)
            pg.close()
        br.close()
    print(f"\n{len(pilih) - len(gagal)}/{len(pilih)} lulus", "" if not gagal else "| gagal: " + " ".join(gagal))
    sys.exit(1 if gagal else 0)

main()
