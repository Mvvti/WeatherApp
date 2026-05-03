import { app, BrowserWindow, ipcMain, shell, type Tray } from 'electron'
import Store from 'electron-store'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import os from 'node:os'
import { getAutostart, setAutostart } from './autostart'
import { createTray } from './tray'

type StoreSchema = {
  windowPosition?: {
    x: number
    y: number
  }
}

type WindowPosition = {
  x: number | undefined
  y: number | undefined
}

type StoreWithAccessors = {
  get: (key: 'windowPosition', defaultValue: WindowPosition) => WindowPosition
  set: (key: 'windowPosition', value: { x: number; y: number }) => void
}

const store = new Store<StoreSchema>()
const positionStore = store as unknown as StoreWithAccessors

const __dirname = path.dirname(fileURLToPath(import.meta.url))

process.env.APP_ROOT = path.join(__dirname, '../..')

export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')
export const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, 'public')
  : RENDERER_DIST

if (os.release().startsWith('6.1')) app.disableHardwareAcceleration()
if (process.platform === 'win32') app.setAppUserModelId(app.getName())

if (!app.requestSingleInstanceLock()) {
  app.quit()
  process.exit(0)
}

let win: BrowserWindow | null = null
let forecastWin: BrowserWindow | null = null
let tray: Tray | null = null
const preload = path.join(__dirname, '../preload/index.mjs')
const indexHtml = path.join(RENDERER_DIST, 'index.html')

ipcMain.handle('get-autostart', () => getAutostart())
ipcMain.handle('set-autostart', (_event, enabled: boolean) => setAutostart(enabled))

async function loadRendererWindow(target: BrowserWindow, hash?: string) {
  if (VITE_DEV_SERVER_URL) {
    const url = hash ? `${VITE_DEV_SERVER_URL}#${hash}` : VITE_DEV_SERVER_URL
    await target.loadURL(url)
    return
  }

  await target.loadFile(indexHtml, hash ? { hash } : undefined)
}

async function createForecastWindow() {
  if (forecastWin && !forecastWin.isDestroyed()) {
    if (forecastWin.isMinimized()) forecastWin.restore()
    forecastWin.show()
    forecastWin.focus()
    return forecastWin
  }

  forecastWin = new BrowserWindow({
    width: 400,
    height: 580,
    frame: true,
    transparent: false,
    alwaysOnTop: false,
    resizable: false,
    title: 'Prognoza pogody',
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#0f172a',
      symbolColor: '#ffffff',
      height: 32,
    },
    icon: path.join(process.env.VITE_PUBLIC ?? RENDERER_DIST, 'favicon.ico'),
    webPreferences: {
      preload,
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  forecastWin.removeMenu()

  await loadRendererWindow(forecastWin, 'forecast')

  forecastWin.on('closed', () => {
    forecastWin = null
  })

  return forecastWin
}

async function createWindow() {
  const storedPosition = positionStore.get('windowPosition', { x: undefined, y: undefined })

  const windowPositionOptions =
    typeof storedPosition.x === 'number' && typeof storedPosition.y === 'number'
      ? { x: storedPosition.x, y: storedPosition.y }
      : {}

  win = new BrowserWindow({
    width: 380,
    height: 470,
    frame: false,
    transparent: true,
    alwaysOnTop: false,
    skipTaskbar: true,
    resizable: false,
    hasShadow: false,
    icon: path.join(process.env.VITE_PUBLIC ?? RENDERER_DIST, 'favicon.ico'),
    ...windowPositionOptions,
    webPreferences: {
      preload,
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  await loadRendererWindow(win)

  win.on('move', () => {
    const [x, y] = win?.getPosition() ?? [0, 0]
    positionStore.set('windowPosition', { x, y })
    win?.webContents.send('move-window', { x, y })
  })

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https:')) shell.openExternal(url)
    return { action: 'deny' }
  })

  tray = createTray(win, () => {
    void createForecastWindow()
  })
}

ipcMain.on('open-forecast', () => {
  void createForecastWindow()
})

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  win = null
  forecastWin = null
  if (process.platform !== 'darwin') app.quit()
})

app.on('second-instance', () => {
  if (!win) return
  if (win.isMinimized()) win.restore()
  win.focus()
})

app.on('activate', () => {
  const allWindows = BrowserWindow.getAllWindows()
  if (allWindows.length) {
    allWindows[0].focus()
  } else {
    createWindow()
  }
})

app.on('before-quit', () => {
  tray?.destroy()
  tray = null
})
