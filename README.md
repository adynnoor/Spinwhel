# Spinwhel

Roda undian (spin wheel) untuk memilih nama secara acak. Bisa dibuka langsung sebagai website (`index.html`), dan sekarang juga tersedia sebagai **aplikasi desktop Windows**.

## Aplikasi Windows

Aplikasi dibuat dengan [Electron](https://www.electronjs.org/) dan berjalan **tanpa internet** (Bootstrap dan ikon sudah disertakan di folder `vendor/`).

### Cara mengunduh file .exe

1. Buka tab **Actions** di repo ini, pilih workflow **Build aplikasi Windows**, lalu buka run terbaru yang berhasil.
2. Di bagian **Artifacts**, unduh **Spinwhel-Windows** (file .zip), lalu ekstrak.
3. Isinya dua file:
   - `Spinwhel-Setup-x.y.z.exe`: installer, membuat shortcut di Desktop dan Start Menu.
   - `Spinwhel-Portable-x.y.z.exe`: langsung jalan tanpa instal (cocok dibawa di flashdisk).

Untuk membuat rilis resmi, buat tag versi, misalnya `v1.0.0`, dan push ke GitHub. File .exe akan otomatis dilampirkan di halaman **Releases**.

> Karena aplikasi belum ditandatangani (code signing), Windows SmartScreen mungkin menampilkan peringatan "Windows protected your PC". Klik **More info** lalu **Run anyway**.

### Pintasan di aplikasi

- `Ctrl+N`: buka jendela roda baru. Judul jendela diberi nomor: Spin Wheel Name Picker (1), (2), (3), dan seterusnya. Setiap jendela punya daftar nama, setting, dan spin sendiri, jadi bisa dipakai untuk dua undian sekaligus (misalnya satu jendela di tiap monitor). Mengklik ikon Spinwhel lagi saat aplikasi sudah terbuka juga membuka jendela baru.
- `F11`: layar penuh (keluar dengan `F11` atau `Esc`)
- `[` : hapus nama pemenang, `]` : lanjutkan spin (sama seperti versi web)
- `Alt`: menampilkan menu (jendela baru, muat ulang, zoom, keluar)

### Menjalankan dari kode sumber

Butuh [Node.js](https://nodejs.org/) 20 atau lebih baru.

```bash
npm install
npm start        # menjalankan aplikasi
npm run dist     # membuat file .exe di folder dist/ (jalankan di Windows)
```

### Mengganti gambar atau suara

Ganti file `15.jpg` (background), `kepalaconi.jpg` (gambar tengah), `contoh.mp3` / `contoh2.mp3` (suara), lalu build ulang. Ikon aplikasi ada di `build/icon.png` (minimal 256x256 piksel).
