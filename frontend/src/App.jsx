import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/navbar';
import ProfileModal from './components/profile-modal';

import Home from './pages/Home';
import Search from './pages/Search';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import OfferDetail from './pages/OfferDetail';
import Admin from './pages/Admin';
import Entreprises from './pages/Entreprises';
import OnBoarding from './pages/OnBoarding';
import Blog from './pages/Blog';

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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/offer/:id" element={<OfferDetail />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/Entreprises" element={<Entreprises />} />
        <Route path="/onboarding" element={<OnBoarding />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/profile" element={<Home />} />
      </Routes>
      <ProfileModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;