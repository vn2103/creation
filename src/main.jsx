import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/space-grotesk'
import './global.css'

createRoot(document.getElementById('root')).render(
  <HelmetProvider><BrowserRouter basename={import.meta.env.BASE_URL}><App /></BrowserRouter></HelmetProvider>,
)
