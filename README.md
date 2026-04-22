# Emergent - Skill-Based Hiring & Assessment Platform

Emergent is a full-stack-ready frontend built with React + Vite for skill-based hiring workflows.
It includes:

- Landing page
- Google login
- Profile setup (Student / Recruiter / Admin)
- Role-based dashboards
- Admin Create Assessment modal
- Assessment visibility for students

## Tech Stack

- React
- Vite
- React Router
- Google OAuth (`@react-oauth/google`)
- ESLint

## Prerequisites

Install these first:

- Node.js (18+ recommended)
- npm (comes with Node)
- A Google Cloud project for OAuth login

## 1) Clone and Install

```bash
git clone <your-repo-url>
cd emergent
npm install
```

## 2) Environment Variables (`.env`)

Create a `.env` file in the project root:

```env
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id.apps.googleusercontent.com
```

Only this variable is required right now.

## 3) How to Get `VITE_GOOGLE_CLIENT_ID`

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Select or create a project.
3. Go to **APIs & Services -> OAuth consent screen**.
4. Configure consent screen (External, app name, email, developer email).
5. Go to **APIs & Services -> Credentials**.
6. Click **Create Credentials -> OAuth client ID**.
7. Select **Web application**.
8. Add:
   - **Authorized JavaScript origins**: `http://localhost:5173`
   - **Authorized redirect URIs**: `http://localhost:5173`
9. Create and copy the generated Client ID.
10. Paste it into `.env` as `VITE_GOOGLE_CLIENT_ID`.

## 4) Run the Project

Start development server:

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

## 5) Useful Commands

```bash
npm run dev      # run locally
npm run lint     # check lint rules
npm run build    # production build
npm run preview  # preview production build
```

## 6) Application Flow

1. Open landing page (`/`)
2. Click **Get Started**
3. Login using Google (`/login`)
4. Complete profile setup (`/profile-setup`)
   - Full name
   - Email
   - Role: Student / Recruiter / Admin
5. Redirect to role-based dashboard (`/dashboard`)

## 7) Role Behavior

- **Admin**
  - Can open **Create Assessment** modal
  - Add assessment title, questions, options, and correct answer
  - Saved assessments appear in the Admin Assessments panel

- **Student**
  - Sees available assessments created by Admin in Recent Assessments
  - `New Assessments` stat reflects real count

- **Recruiter**
  - Recruiter dashboard layout is available

## 8) Local Storage Keys Used

The current frontend stores temporary data in browser localStorage:

- `emergent-user` - logged-in user profile and role
- `emergent-admin-assessments` - admin-created assessments

## 9) Troubleshooting

- Google button not working:
  - Check `.env` has valid `VITE_GOOGLE_CLIENT_ID`
  - Restart dev server after editing `.env`
  - Ensure `http://localhost:5173` is in OAuth origins

- Login redirects unexpectedly:
  - Clear localStorage and login again

- Port mismatch:
  - If Vite uses another port, add that origin in Google OAuth settings

## 10) Current Project Structure (Important Files)

```text
src/
  App.jsx
  App.css
  main.jsx
  context/
    AuthContext.jsx
    authContextValue.js
    useAuth.js
  pages/
    LandingPage.jsx
    LoginPage.jsx
    ProfileSetupPage.jsx
    RoleDashboardPage.jsx
```

---

If you want backend integration next, connect:

- Google token verification API
- Role-based user persistence in database
- Assessment CRUD APIs and student submission APIs
