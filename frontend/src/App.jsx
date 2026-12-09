import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { LanguageProvider } from '@/contexts/LanguageContext'
import ProtectedRoute from '@/components/ProtectedRoute'
import SuperAdminRoute from '@/components/SuperAdminRoute'
import PublicOnlyRoute from '@/components/PublicOnlyRoute'

// Pages publiques
import Home from './pages/Home'
const Demo = lazy(() => import('./pages/Demo'))
const NotFound = lazy(() => import('./pages/NotFound'))
const ClientQuiz = lazy(() => import('./pages/ClientQuiz'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const Support = lazy(() => import('./pages/Support'))
const AccountDeletion = lazy(() => import('./pages/AccountDeletion'))
import CookieConsentBanner from '@/components/common/CookieConsentBanner'
import AppTelemetry from '@/components/common/AppTelemetry'

// Pages d'authentification
const Login = lazy(() => import('./pages/Auth/Login'))
const Register = lazy(() => import('./pages/Auth/Register'))
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'))
const AuthCallback = lazy(() => import('./pages/Auth/AuthCallback'))

// Dashboard
const DashboardLayout = lazy(() => import('./components/Dashboard/DashboardLayout'))
const Overview = lazy(() => import('./pages/Dashboard/Overview'))
const Clients = lazy(() => import('./pages/Dashboard/Clients'))
const ClientDetail = lazy(() => import('./pages/Dashboard/ClientDetail'))
const Invitations = lazy(() => import('./pages/Dashboard/Invitations'))
const Analytics = lazy(() => import('./pages/Dashboard/Analytics'))
const Questionnaires = lazy(() => import('./pages/Dashboard/Questionnaires'))
const QuestionBank = lazy(() => import('./pages/Dashboard/QuestionBank'))
const Settings = lazy(() => import('./pages/Dashboard/Settings'))
const Admin = lazy(() => import('./pages/Dashboard/Admin'))

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center text-gray-500" role="status">
      Chargement…
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppTelemetry />
          <Suspense fallback={<PageLoader />}>
          <Routes>
          {/* Routes publiques */}
          <Route path="/" element={<Home />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/quiz/:clientId" element={<ClientQuiz />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/support" element={<Support />} />
          <Route path="/account-deletion" element={<AccountDeletion />} />
          
          {/* Routes d'authentification */}
          <Route
            path="/auth/login"
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/auth/register"
            element={
              <PublicOnlyRoute>
                <Register />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/auth/forgot-password"
            element={
              <PublicOnlyRoute>
                <ForgotPassword />
              </PublicOnlyRoute>
            }
          />
          <Route path="/auth/callback" element={<AuthCallback />} />
          
          {/* Routes Dashboard (protégées) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Overview />} />
            <Route path="clients" element={<Clients />} />
            <Route path="clients/:clientId" element={<ClientDetail />} />
            <Route path="invitations" element={<Invitations />} />
            <Route path="questionnaires" element={<Questionnaires />} />
            <Route path="question-bank" element={<QuestionBank />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route
              path="admin"
              element={
                <SuperAdminRoute>
                  <Admin />
                </SuperAdminRoute>
              }
            />
            {/* Capture les sous-routes inconnues du dashboard DANS le layout protégé.
                Sans ce fallback, /dashboard/analytics tomberait sur le * top-level,
                démonterait ProtectedRoute, et causerait le bug "Chargement..." au retour. */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* 404 — uniquement pour les routes hors /dashboard */}
          <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          <CookieConsentBanner />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App
