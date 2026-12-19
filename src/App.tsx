import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import './App.css'

const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const Contact = lazy(() => import('./pages/Contact'))
const ThreeBackground = lazy(() => import('./components/ThreeBackground'))

const DIMMED_ROUTES = new Set(['/about', '/projects'])

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm">
      Loading...
    </div>
  )
}

function AppShell() {
  const { pathname } = useLocation()
  const isDimmedRoute = DIMMED_ROUTES.has(pathname)

  return (
    <div className="relative min-h-screen bg-slate-900 text-white overflow-hidden">
      <Suspense fallback={null}>
        <ThreeBackground dimmed={isDimmedRoute} />
      </Suspense>
      <Navbar />
      <div className="relative z-10">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
