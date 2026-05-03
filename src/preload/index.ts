import { contextBridge, ipcRenderer } from 'electron'

type MoveWindowPayload = {
  x: number
  y: number
}

const electronAPI = {
  onMoveWindow(callback: (position: MoveWindowPayload) => void) {
    const listener = (_event: Electron.IpcRendererEvent, payload: MoveWindowPayload) => {
      callback(payload)
    }

    ipcRenderer.on('move-window', listener)

    return () => {
      ipcRenderer.removeListener('move-window', listener)
    }
  },

  onRefreshWeather(callback: () => void) {
    const listener = () => {
      callback()
    }

    ipcRenderer.on('refresh-weather', listener)

    return () => {
      ipcRenderer.removeListener('refresh-weather', listener)
    }
  },

  getAutostart() {
    return ipcRenderer.invoke('get-autostart') as Promise<boolean>
  },

  setAutostart(enabled: boolean) {
    return ipcRenderer.invoke('set-autostart', enabled) as Promise<void>
  },

  openForecast() {
    ipcRenderer.send('open-forecast')
  },
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)
