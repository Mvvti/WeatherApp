import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Units = 'metric' | 'imperial'

type SettingsState = {
  city: string
  units: Units
  refreshMinutes: number
  setCity: (city: string) => void
  setUnits: (units: Units) => void
  setRefreshMinutes: (minutes: number) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      city: 'Warsaw',
      units: 'metric',
      refreshMinutes: 30,
      setCity: (city) => set({ city }),
      setUnits: (units) => set({ units }),
      setRefreshMinutes: (minutes) => set({ refreshMinutes: minutes }),
    }),
    {
      name: 'weather-widget-settings',
    },
  ),
)
