import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function ProfileSetupPage() {
  const navigate = useNavigate()
  const { user, completeProfile } = useAuth()
  const [fullName, setFullName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [role, setRole] = useState(user?.role || '')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!role) return

    completeProfile({
      name: fullName.trim(),
      email: email.trim(),
      role,
    })
    navigate('/dashboard')
  }

  return (
    <main className="setup-page">
      <section className="setup-card">
        <div className="setup-logo" aria-hidden="true">
          ✦
        </div>
        <h1 className="setup-title">Welcome to Emergent</h1>
        <p className="setup-subtitle">Let&apos;s set up your profile to get started</p>

        <form className="setup-form" onSubmit={handleSubmit}>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="John Doe"
            required
          />

          <label htmlFor="emailAddress">Email Address</label>
          <input
            id="emailAddress"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="john@example.com"
            required
          />

          <label htmlFor="role">I am a...</label>
          <select
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
          >
            <option value="">Select your role</option>
            <option value="student">Student</option>
            <option value="recruiter">Recruiter</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="setup-submit">
            Create Profile
          </button>
        </form>
      </section>
    </main>
  )
}

export default ProfileSetupPage
