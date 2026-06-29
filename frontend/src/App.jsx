import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { TontineProvider } from './context/TontineContext'

import Login       from './pages/auth/Login'
import Register    from './pages/auth/Register'
import Dashboard   from './pages/dashboard/Dashboard'
import Groupes     from './pages/groupes/Groupes'
import Cotisations from './pages/cotisations/Cotisations'
import Tours       from './pages/tours/Tours'
import Profil      from './pages/profil/Profil'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <span className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
    </div>
  )
  return user ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to="/dashboard" replace /> : children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"         element={<Navigate to="/dashboard" replace />} />
      <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/dashboard"   element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/groupes"     element={<PrivateRoute><Groupes /></PrivateRoute>} />
      <Route path="/cotisations" element={<PrivateRoute><Cotisations /></PrivateRoute>} />
      <Route path="/tours"       element={<PrivateRoute><Tours /></PrivateRoute>} />
      <Route path="/profil"      element={<PrivateRoute><Profil /></PrivateRoute>} />
      <Route path="*"            element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TontineProvider>
          <AppRoutes />
          <Toaster position="top-right" toastOptions={{
            style: { borderRadius: '12px', background: '#1e293b', color: '#f8fafc', fontSize: '14px' },
          }} />
        </TontineProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}