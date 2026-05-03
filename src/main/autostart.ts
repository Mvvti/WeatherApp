import { app } from 'electron'

export function setAutostart(enabled: boolean): void {
  app.setLoginItemSettings({ openAtLogin: enabled })
}

export function getAutostart(): boolean {
  return app.getLoginItemSettings().openAtLogin
}
