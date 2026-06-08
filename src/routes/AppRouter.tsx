import { Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from '../pages/auth'
import { RegisterPage } from '../pages/auth'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
