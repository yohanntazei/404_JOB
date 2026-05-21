import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/home/navbar';
import ProfileModal from './components/home/profile-modal';

const Home = lazy(() => import('./pages/Home'));
const Search = lazy(() => import('./pages/Search'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const OfferDetail = lazy(() => import('./pages/OfferDetail'));
const Admin = lazy(() => import('./pages/Admin'));
const CompanyDashboard = lazy(() => import('./pages/CompanyDashboard'));
const Entreprises = lazy(() => import('./pages/Entreprises'));
const Blog = lazy(() => import('./pages/Blog'));
const NotFound404 = lazy(() => import('./pages/NotFound'));

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isModalOpen = location.pathname === '/profile';

  const closeModal = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <NavBar />
      <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/offer/:id" element={<OfferDetail />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/company" element={<CompanyDashboard />} />
          <Route path="/Entreprises" element={<Entreprises />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/profile" element={<Home />} />
          <Route path="/404" element={<NotFound404 />} />
        </Routes>
      </Suspense>
      {isModalOpen && <ProfileModal isOpen={isModalOpen} onClose={closeModal} />}
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
