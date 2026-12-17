// electron-main.js
// This is the main process for Electron.
// It creates the desktop window and loads the React app.

const { app, BrowserWindow } = require('electron')
const path = require('path')

// Create the application window
function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  // In development, load from Vite server
  // In production, load the built files
  const isDev = process.env.NODE_ENV === 'development'
  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    // Load the built index.html (relative path works better in the packaged app)
    win.loadFile(path.join(__dirname, 'dist', 'index.html'))
  }
}

// When Electron is ready, create the window
app.whenReady().then(createWindow)

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
