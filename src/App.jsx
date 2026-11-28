import React, { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout, Opening } from './ui'
import Home from './Home'
const Pages = lazy(() => import('./Pages'))
const Playground = lazy(() => import('./Playground'))

export default function App() {
  return <Routes>
    <Route path="/" element={<Opening />} />
    <Route element={<MainLayout />}>
      <Route path="home" element={<Home />} />
      <Route path="playground" element={<Suspense fallback={<p className="wrap loading">Loading tools…</p>}><Playground /></Suspense>} />
      <Route path="*" element={<Suspense fallback={<p className="wrap loading">Loading page…</p>}><Pages /></Suspense>} />
    </Route>
  </Routes>
}
