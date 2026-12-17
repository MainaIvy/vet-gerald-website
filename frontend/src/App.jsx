import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Portal from './pages/Portal'
import VetDashboard from './pages/VetDashboard'
import ShopPage from './pages/ShopPage'
import NotFound from './pages/NotFound'

function ProtectedRoute({ children, role }) {
  const { user, loading, isAuthenticated } = useAuth()
  const location = useLocation()
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])
  return null
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-background text-ink">
          <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/portal"
            element={
              <ProtectedRoute role="client">
                <Portal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vet/dashboard"
            element={
              <ProtectedRoute role="vet">
                <VetDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
