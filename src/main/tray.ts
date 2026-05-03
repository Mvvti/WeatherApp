import { app, BrowserWindow, Menu, Tray, nativeImage } from 'electron'
import { existsSync } from 'node:fs'
import path from 'node:path'

export function createTray(win: BrowserWindow, openForecast: () => void): Tray {
  const iconPath = path.join(process.env.VITE_PUBLIC ?? '', 'favicon.ico')
  const trayImage = existsSync(iconPath) ? iconPath : nativeImage.createEmpty()
  const tray = new Tray(trayImage)

  tray.setToolTip('Weather Widget')

  const menu = Menu.buildFromTemplate([
    {
      label: 'Pokaz / Ukryj',
      click: () => {
        if (win.isVisible()) {
          win.hide()
        } else {
          win.show()
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Prognoza',
      click: () => {
        openForecast()
      },
    },
    { type: 'separator' },
    {
      label: 'Odswiez pogode',
      click: () => {
        win.webContents.send('refresh-weather')
      },
    },
    { type: 'separator' },
    {
      label: 'Zamknij',
      click: () => {
        win.destroy()
        app.quit()
      },
    },
  ])

  tray.setContextMenu(menu)

  tray.on('double-click', () => {
    win.show()
  })

  return tray
}
