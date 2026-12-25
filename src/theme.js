import config from '../site.config.json'

/** The visitor's saved choice, otherwise the phone's own setting. */
export function startsDark() {
  try {
    const saved = localStorage.getItem('gym-theme')
    if (saved) return saved === 'dark'
  } catch { /* private browsing */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function applyTheme(dark) {
  for (const [key, value] of Object.entries(dark ? config.darkColors : config.colors)) document.documentElement.style.setProperty(`--${key}`, value)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]').content = (dark ? config.darkColors : config.colors).bg
}
