const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// Satu proses aplikasi saja. Kalau ikon aplikasi diklik lagi saat aplikasi
// sudah terbuka, yang dibuka adalah jendela roda baru (lihat 'second-instance').
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

// Izinkan suara spin diputar tanpa harus klik dulu.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const CASCADE_OFFSET = 40;
// Judul awal jendela. Setelah user mengisi form "Name Spinwheel",
// judul jendela berubah mengikuti nama tersebut (dari <title> halaman).
const WINDOW_TITLE = 'Spin Wheel Name Picker';

// Membuka jendela roda baru. Setiap jendela berdiri sendiri: daftar nama,
// setting, dan spin-nya tidak saling memengaruhi.
function createWindow() {
  const isFirst = BrowserWindow.getAllWindows().length === 0;
  const options = {
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: WINDOW_TITLE,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    backgroundColor: '#f0f0f0',
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  };

  // Jendela tambahan digeser sedikit dari jendela yang sedang aktif
  // supaya tidak menumpuk persis di atasnya.
  const current = BrowserWindow.getFocusedWindow();
  if (!isFirst && current && !current.isFullScreen() && !current.isMaximized()) {
    const [x, y] = current.getPosition();
    options.x = x + CASCADE_OFFSET;
    options.y = y + CASCADE_OFFSET;
  }

  const win = new BrowserWindow(options);
  win.loadFile(path.join(__dirname, '..', 'index.html'));

  win.once('ready-to-show', () => {
    if (isFirst) win.maximize();
    win.show();
  });

  // Tautan eksternal dibuka di browser bawaan, bukan di dalam aplikasi.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const ctrl = input.control || input.meta;
    if (input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    } else if (input.key === 'Escape' && win.isFullScreen()) {
      win.setFullScreen(false);
    } else if (ctrl && !input.shift && !input.alt && input.key.toLowerCase() === 'n') {
      createWindow();
      event.preventDefault();
    }
  });

  return win;
}

app.on('second-instance', () => {
  createWindow();
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {
      label: 'Aplikasi',
      submenu: [
        // Pintasan Ctrl+N ditangani di 'before-input-event' agar tetap jalan
        // walau menu sedang tersembunyi.
        { label: 'Jendela Baru', accelerator: 'CmdOrCtrl+N', registerAccelerator: false, click: () => createWindow() },
        { label: 'Tutup Jendela', role: 'close' },
        { type: 'separator' },
        { label: 'Muat Ulang', role: 'reload' },
        { label: 'Layar Penuh (F11)', role: 'togglefullscreen' },
        { type: 'separator' },
        { label: 'Perbesar', role: 'zoomIn' },
        { label: 'Perkecil', role: 'zoomOut' },
        { label: 'Ukuran Normal', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'Keluar', role: 'quit' },
      ],
    },
  ]));
  createWindow();
});

app.on('window-all-closed', () => {
  app.quit();
});
