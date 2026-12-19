import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loading from './components/Loading'

// Route-level code splitting keeps the initial bundle light.
const Home = lazy(() => import('./pages/Home'))
const Activation = lazy(() => import('./pages/Activation'))
const Success = lazy(() => import('./pages/Success'))

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bg text-white relative overflow-x-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-purple-radial" />
        <div className="absolute inset-0 bg-purple-radial-2" />
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <Navbar />
      <main className="relative">
        <AnimatePresence mode="wait">
          <Suspense
            fallback={
              <div className="flex min-h-[70vh] items-center justify-center">
                <Loading label="Loading page..." size="lg" />
              </div>
            }
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/activate" element={<Activation />} />
              <Route path="/success" element={<Success />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
