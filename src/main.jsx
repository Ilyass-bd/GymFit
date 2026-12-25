import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/figtree'
import '@fontsource-variable/readex-pro'
import { applyTheme, startsDark } from './theme.js'
import './styles.css'
import App from './App.jsx'

applyTheme(startsDark())
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
