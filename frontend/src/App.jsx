import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import Search from './pages/Search';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login'
import Register from './pages/Register'
import OfferDetail from './pages/OfferDetail';
import Admin from './pages/Admin';
import Entreprises from './pages/entreprises';
import OnBoarding from './pages/OnBoarding';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/offer/:id" element={<OfferDetail />} />
          <Route path="/admin" element={<Admin />} />
          <Route path='/entreprises' element={<Entreprises />} />
          <Route path='/OnBoarding' element={<OnBoarding />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;