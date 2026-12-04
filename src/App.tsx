import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import DashboardPage from './pages/DashboardPage';

function AuthPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <HomePage />
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <AuthPage>
              <LoginPage />
            </AuthPage>
          }
        />
        <Route
          path="/signup"
          element={
            <AuthPage>
              <SignUpPage />
            </AuthPage>
          }
        />
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <DashboardPage />
            </>
          }
        />
      </Routes>
    </div>
  );
}
