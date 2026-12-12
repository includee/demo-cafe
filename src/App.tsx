import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { MobileBar } from './components/MobileBar'
import { TrayProvider } from './hooks/useTray'
import { ReserveProvider } from './hooks/useReserve'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollManager } from './components/ScrollManager'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Home from './pages/Home'

const Menu = lazy(() => import('./pages/Menu'))
const TrayDrawer = lazy(() => import('./components/TrayDrawer').then((m) => ({ default: m.TrayDrawer })))
const Cursor = lazy(() => import('./components/Cursor').then((m) => ({ default: m.Cursor })))

export default function App() {
  const location = useLocation()
  useSmoothScroll()
  return (
    <MotionConfig reducedMotion="user">
      <TrayProvider>
      <ReserveProvider>
      <a href="#main" className="label fixed left-4 top-4 z-[200] -translate-y-20 bg-espresso px-4 py-3 text-ivory focus:translate-y-0">Skip to content</a>
      <Navbar />
      <ScrollManager />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Suspense fallback={<div className="min-h-svh" />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <MobileBar />
      <Suspense fallback={null}><TrayDrawer /><Cursor /></Suspense>
      </ReserveProvider>
      </TrayProvider>
    </MotionConfig>
  )
}
