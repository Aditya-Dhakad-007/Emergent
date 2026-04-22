import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { useAuth } from './context/useAuth'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import ProfileSetupPage from './pages/ProfileSetupPage'
import RoleDashboardPage from './pages/RoleDashboardPage'

function App() {
  const { isAuthenticated, user } = useAuth()
  const isProfileCompleted = Boolean(user?.profileCompleted)

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            isProfileCompleted ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/profile-setup" replace />
            )
          ) : (
            <LoginPage />
          )
        }
      />
      <Route
        path="/profile-setup"
        element={
          isAuthenticated ? (
            isProfileCompleted ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <ProfileSetupPage />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? (
            isProfileCompleted ? (
              <RoleDashboardPage />
            ) : (
              <Navigate to="/profile-setup" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  )
}

export default App
