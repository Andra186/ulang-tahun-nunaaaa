# The Birthday Folio — Nuhaa Layyina Azzahra

Website hadiah ulang tahun interaktif bergaya **scrapbook & polaroid bernuansa biru elegan** dengan surat pembuka ala **Harry Potter Owl Post**, font utama **Lumos**, galeri 26 polaroid yang bisa dibalik, dan kue *cheesecake* interaktif bersama kucing hitam.

---

## 1. Cara Edit Isi Surat & Caption di VS Code

Kamu **tidak perlu** menyentuh `index.html`, `styles.css`, atau `script.js` untuk mengubah teks! Cukup buka file **`content.js`** di VS Code:

1. **Mengisi Surat Harry Potter:**
   Cari bagian `letter:` lalu ganti kalimat di dalam `paragraphs: [ ... ]` dengan tulisan aslimu untuk Nuhaa.
   Kamu juga bisa mengubah `signature:` dengan namamu atau panggilan sayangmu.

2. **Mengubah Caption & Catatan Rahasia Polaroid:**
   Cari bagian `photos: [ ... ]`. Setiap foto punya:
   - `caption`: tulisan tangan di bagian depan polaroid.
   - `backNote`: pesan rahasia yang muncul dengan animasi ketik saat polaroid diklik/dibalik.
   - `dateLabel`: label tanggal/folio di pojok polaroid.

3. **Mengubah Dialog Kucing Hitam & Ucapan Setelah Tiup Lilin:**
   Cari bagian `cake:` untuk mengedit `catLines` dan `afterWishMessage`.

4. **Mengubah 4 Kartu Saku di Bagian Bawah:**
   Cari bagian `pocketNotes:` untuk mengedit judul dan isi pesan.

5. **Menambahkan Lagu MP3 Sendiri (Opsional):**
   - Taruh file `.mp3` kamu ke dalam folder `assets/` (misalnya `assets/lagu-kita.mp3`).
   - Di `content.js`, isi `audio.customTrackUrl: "assets/lagu-kita.mp3"`.
   - Jika dibiarkan kosong `""`, website otomatis memainkan melodi kotak musik lembut buatan sendiri saat tombol **Musik** diklik.

---

## 2. Cara Preview di VS Code

- Cara termudah: buka folder `nuhaa-birthday` di **VS Code**, klik kanan `index.html`, lalu pilih **Open with Live Server** (jika sudah install ekstensi *Live Server*), **atau** cukup klik ganda `index.html` di File Explorer untuk langsung membukanya di Chrome/Edge.

---

## 3. Cara Hosting Gratis (Supaya Jadi Link Siap Kirim!)

### Opsi A — Paling Cepat (1 Menit): **Netlify Drop**
1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop) (login gratis dengan Google/GitHub).
2. Tarik (*drag & drop*) seluruh folder **`nuhaa-birthday`** ke kotak upload di browser.
3. Selesai! Netlify langsung memberi link aktif (kamu juga bisa ubah nama link-nya di *Site configuration → Change site name*, misalnya `happy-birthday-nuhaa.netlify.app`).

### Opsi B — **GitHub Pages**
1. Buat repository baru di GitHub (misal `untuk-nuhaa`).
2. Upload seluruh isi folder `nuhaa-birthday` ke repository tersebut.
3. Masuk ke **Settings → Pages → Branch: `main` (`/root`) → Save**.
4. Dalam 1–2 menit link siap dibuka di `https://<username>.github.io/untuk-nuhaa/`.

### Opsi C — **Vercel**
1. Hubungkan repository GitHub kamu ke [vercel.com](https://vercel.com), klik **Deploy**, dan link langsung aktif.
