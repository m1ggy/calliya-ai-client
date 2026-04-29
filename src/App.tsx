import './App.css'

import { PrivateRoute } from '@/components/private-route'
import { Navigate, Route, Routes } from 'react-router-dom'

import DashboardPage from '@/pages/dashboard/dashboard'
import LoginPage from '@/pages/login/login'
import NotFoundPage from '@/pages/not-found/not-found'

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Protected 404 */}
        <Route path="/404" element={<NotFoundPage />} />

        {/* Catch all protected routes */}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  )
}

export default App
