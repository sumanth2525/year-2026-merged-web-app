import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

// Lazy load pages for code splitting and faster initial load
const Home = lazy(() => import('./pages/Home'))
const Health = lazy(() => import('./pages/Health'))
const Finance = lazy(() => import('./pages/Finance'))
const Notes = lazy(() => import('./pages/Notes'))
const Investments = lazy(() => import('./pages/Investments'))
const Passwords = lazy(() => import('./pages/Passwords'))

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-gray-600">Loading...</div>
  </div>
)

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/health" element={<Health />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/passwords" element={<Passwords />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  )
}

export default App

