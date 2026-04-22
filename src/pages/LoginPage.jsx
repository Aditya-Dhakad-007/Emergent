import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  const onSuccess = (credentialResponse) => {
    if (!credentialResponse.credential) return

    const profile = jwtDecode(credentialResponse.credential)
    login({
      email: profile.email,
      name: profile.name,
      picture: profile.picture,
      token: credentialResponse.credential,
    })
    navigate('/profile-setup')
  }

  return (
    <main className="page auth-page">
      <section className="auth-card">
        <p className="brand">Emergent</p>
        <h2>Login to continue</h2>
        <p className="auth-subtitle">Sign in with your Google account to access the platform.</p>

        {clientId ? (
          <div className="google-wrap">
            <GoogleLogin onSuccess={onSuccess} onError={() => {}} theme="filled_black" />
          </div>
        ) : (
          <p className="setup-note">
            Add <code>VITE_GOOGLE_CLIENT_ID</code> in a <code>.env</code> file to enable Google login.
          </p>
        )}

        <Link to="/" className="text-btn back-link">
          Back to home
        </Link>
      </section>
    </main>
  )
}

export default LoginPage
