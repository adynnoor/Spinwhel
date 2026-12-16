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

### Nama spinwheel

Saat aplikasi dibuka (dan setiap membuka jendela baru), muncul form **Name Spinwheel**. Nama yang diisi, misalnya "Spin Pelanggan", menjadi judul jendela.

### Pintasan di aplikasi

| Tombol | Fungsi |
|---|---|
| `F1` | Hapus Nama (saat nama pemenang tampil) |
| `F2` | Lanjutkan Spin (saat nama pemenang tampil) |
| `F3` | Spin |
| `F4` | Buka / tutup List Nama |
| `F5` | Acak Nama: mengacak urutan nama di List Nama dan di roda (juga ada tombol **Acak Nama** di List Nama) |
| `Ctrl+N` | Buka jendela roda baru. Setiap jendela punya daftar nama, setting, dan spin sendiri. Mengklik ikon Spinwhel lagi saat aplikasi sudah terbuka juga membuka jendela baru. |
| `F11` | Layar penuh (keluar dengan `F11` atau `Esc`) |
| `Alt` | Menampilkan menu (jendela baru, muat ulang, zoom, keluar) |

Aturan hotkey:
- Saat nama pemenang tampil, hanya `F1` dan `F2` yang aktif. `F3` dan `F4` aktif lagi setelah memilih salah satunya.
- Saat List Nama terbuka, hanya `F4` dan `F5` yang aktif. `F1`, `F2`, dan `F3` aktif lagi setelah List Nama ditutup (tombol X atau `F4`).
- Saat roda berputar, `F4` dan `F5` tidak aktif. Saat nama pemenang tampil, `F5` juga tidak aktif.
- Saat form Name Spinwheel tampil, semua hotkey nonaktif.
- Tombol lama `[` `]` `\` `/` tetap berfungsi dengan aturan yang sama.

### Menjalankan dari kode sumber

Butuh [Node.js](https://nodejs.org/) 20 atau lebih baru.

```bash
npm install
npm start        # menjalankan aplikasi
npm run dist     # membuat file .exe di folder dist/ (jalankan di Windows)
```

### Mengganti gambar atau suara

Ganti file `15.jpg` (background), `kepalaconi.jpg` (gambar tengah), `tick.wav` (bunyi tik saat roda berputar), `contoh2.mp3` (suara pemenang), lalu build ulang.

Roda berputar selama 5 detik (`SPIN_DURATION_MS` di `index.html`). Bunyi tik diputar setiap roda bergerak 30 derajat (`TICK_STEP_DEG`), jadi temponya cepat di awal lalu melambat mengikuti roda. Ikon aplikasi ada di `build/icon.png` (minimal 256x256 piksel).
