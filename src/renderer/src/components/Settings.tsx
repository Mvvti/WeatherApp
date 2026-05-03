import { useEffect, useState } from 'react'
import { useSettingsStore } from '@/store/settingsStore'

type SettingsProps = {
  onClose: () => void
}

type ElectronAPI = {
  getAutostart?: () => Promise<boolean>
  setAutostart?: (enabled: boolean) => Promise<void>
}

export function Settings({ onClose }: SettingsProps): JSX.Element {
  const city = useSettingsStore((state) => state.city)
  const units = useSettingsStore((state) => state.units)
  const refreshMinutes = useSettingsStore((state) => state.refreshMinutes)
  const setCity = useSettingsStore((state) => state.setCity)
  const setUnits = useSettingsStore((state) => state.setUnits)
  const setRefreshMinutes = useSettingsStore((state) => state.setRefreshMinutes)

  const [autostart, setAutostartState] = useState<boolean>(false)

  useEffect(() => {
    let active = true
    const maybeElectronAPI = (window as Window & { electronAPI?: ElectronAPI }).electronAPI

    if (!maybeElectronAPI?.getAutostart) {
      return () => {
        active = false
      }
    }

    void maybeElectronAPI.getAutostart().then((value) => {
      if (active) {
        setAutostartState(value)
      }
    })

    return () => {
      active = false
    }
  }, [])

  const handleAutostartChange = async (checked: boolean) => {
    const previous = autostart
    setAutostartState(checked)

    const maybeElectronAPI = (window as Window & { electronAPI?: ElectronAPI }).electronAPI
    if (!maybeElectronAPI?.setAutostart) {
      return
    }

    try {
      await maybeElectronAPI.setAutostart(checked)
    } catch {
      setAutostartState(previous)
    }
  }

  return (
    <section className="h-full overflow-y-auto rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md">
      <div className="mb-3 flex flex-col gap-1">
        <label className="text-xs text-white/70">Miasto</label>
        <input
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Np. Warsaw"
          className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40 [-webkit-app-region:no-drag]"
        />
      </div>

      <div className="mb-3 flex flex-col gap-1">
        <label className="text-xs text-white/70">Jednostki</label>
        <div className="flex gap-2">
          <button
            type="button"
            className={`rounded-lg border border-white/20 px-3 py-2 text-sm [-webkit-app-region:no-drag] ${
              units === 'metric' ? 'bg-white/80 text-slate-900' : 'bg-white/10 text-white'
            }`}
            onClick={() => setUnits('metric')}
          >
            {'\u00B0C'}
          </button>
          <button
            type="button"
            className={`rounded-lg border border-white/20 px-3 py-2 text-sm [-webkit-app-region:no-drag] ${
              units === 'imperial' ? 'bg-white/80 text-slate-900' : 'bg-white/10 text-white'
            }`}
            onClick={() => setUnits('imperial')}
          >
            {'\u00B0F'}
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-col gap-1">
        <label className="text-xs text-white/70">Czestotliwosc odswiezania</label>
        <select
          value={refreshMinutes}
          onChange={(event) => setRefreshMinutes(Number(event.target.value))}
          className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white outline-none [-webkit-app-region:no-drag]"
        >
          <option value={10}>10 minut</option>
          <option value={30}>30 minut</option>
          <option value={60}>60 minut</option>
        </select>
      </div>

      <div className="mb-4 flex items-center gap-2">
        <input
          id="autostart"
          type="checkbox"
          checked={autostart}
          onChange={(event) => void handleAutostartChange(event.target.checked)}
          className="h-4 w-4 rounded border border-white/20 bg-white/10 [-webkit-app-region:no-drag]"
        />
        <label htmlFor="autostart" className="text-sm text-white/90 [-webkit-app-region:no-drag]">
          Uruchamiaj przy starcie Windows
        </label>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white transition hover:bg-white/20 [-webkit-app-region:no-drag]"
      >
        Zamknij
      </button>
    </section>
  )
}
