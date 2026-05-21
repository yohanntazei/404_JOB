// components/navbar.jsx
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState, useRef, useEffect } from "react";
import { useTheme } from '../../context/ThemeContext';


const NavBar = () => {
    const { dark, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [_tapCount, _setTapCount] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const dropdownRef = useRef(null);

    const onBrandClick = () => {
        const next = _tapCount + 1;
        _setTapCount(next);
        if (next >= 5) {
            setModalOpen(true);
            _setTapCount(0);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);


    const handleAccountClick = () => {
        setDropdownOpen(false);
        navigate('/profile');
    };

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
    };

    // Common links
    const commonLinks = [
        ['You hiring ?', '/Entreprises'],
        ['Blog', '/blog'],
        ['Dashboard', '/dashboard'],
        ['Search a Job', '/search']
    ];


    return (
        <>
        <nav className="navbar" style={{
            position: 'fixed',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            padding: '16px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--nav-bg)',
            backdropFilter: 'blur(8px)',
            border: 'var(--nav-border)',
            transition: 'all 0.4s',
            borderRadius: '100px',
            boxShadow: 'var(--nav-box-shadow)',
            marginTop: '12px',
            maxWidth: '1584px',
            width: '95%',
            height: '54px',
            overflow: 'visible',
            fontFamily: 'Syne, sans-serif',
            boxSizing: 'border-box'
        }}>
            {/* Logo */}
            <Link to="/" style={{ textDecoration: 'none' }} onClick={onBrandClick}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.72rem', color: '#FF8C00', textShadow: '0 0 14px rgba(255,140,0,0.65)', letterSpacing: '0.05em' }}>404</span>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '1rem', fontWeight: 700, color: 'var(--text)' }}>Job</span>
                </div>
            </Link>

            {/* Hamburger button */}
            <button
                className="navbar-hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                style={{
                    display: 'none',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '6px',
                    color: 'var(--text)',
                    fontSize: '22px',
                    lineHeight: 1,
                }}
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            {/* Desktop links */}
            <div className="navbar-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                {/* Theme */}
                <button onClick={toggleTheme} style={{
                    background: 'none',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '6px 10px',
                    color: 'var(--text)',
                    cursor: 'pointer',
                    fontSize: '16px',
                }}>
                    {dark ? '☀️' : '🌙'}
                </button>

                {/* User Logged ? */}
                {!user ? (
                    // User Not Logged
                    <>
                        {/* Links */}
                        {commonLinks.map(([label, to]) => (
                            <Link key={to} to={to} style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s', fontWeight: '550' }}>
                                {label}
                            </Link>
                        ))}
                        {/* Log in button */}
                        <Link to="/login" style={{
                            background: '#FF8C00', color: 'var(--text)', padding: '0.5rem 1.3rem',
                            borderRadius: '100px', textDecoration: 'none',
                            fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.875rem',
                        }}>
                            Log in
                        </Link>
                    </>
                ) : (
                    // User Logged
                    <>
                        {/* Links */}
                        {commonLinks.map(([label, to]) => (
                            <Link key={to} to={to} style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s', fontWeight: '550' }}>
                                {label}
                            </Link>
                        ))}
                        {/* Company Dashboard link */}
                        {(user.role === 'company' || user.role === 'admin') && (
                            <Link to="/company" style={{ color: '#FF8C00', textDecoration: 'none', fontSize: '14px', fontWeight: '700', border: '1px solid #FF8C00', borderRadius: '100px', padding: '4px 14px' }}>
                                My Offers
                            </Link>
                        )}
                        {/* -> Avatar(account) + dropdown */}
                        <div
                            onClick={() => setDropdownOpen(!dropdownOpen)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {/* Username */}
                            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>
                                {user.firstName || user.email.split('@')[0]}
                            </span>
                            {/* Avatar */}
                            <img src="https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=Luis" alt="Avatar" width={32} height={32} style={{ borderRadius: '50%' }} />
                        </div>
                        {/* Dropdown */}
                        {dropdownOpen && (
                            <div
                                ref={dropdownRef}
                                style={{
                                    position: 'absolute',
                                    top: 'calc(100% + 8px)',
                                    right: 0,
                                    background: 'var(--nav-drop-bg)',
                                    color: 'var(--text)',
                                    borderRadius: '8px',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                                    minWidth: '150px',
                                    zIndex: 1000,
                                }}>
                                <div onClick={handleAccountClick} style={{ padding: '10px', cursor: 'pointer' }}>Account</div>
                                <div onClick={handleLogout} style={{ padding: '10px', cursor: 'pointer', color: '#ff0000' }}>Log out</div>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="navbar-mobile-menu">
                    <button onClick={toggleTheme} style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '16px', color: 'var(--text)', padding: '12px 0', textAlign: 'left',
                    }}>
                        {dark ? '☀️ Light mode' : '🌙 Dark mode'}
                    </button>
                    {commonLinks.map(([label, to]) => (
                        <Link key={to} to={to}
                            onClick={() => setMenuOpen(false)}
                            style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '15px', fontWeight: '550', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                            {label}
                        </Link>
                    ))}
                    {!user ? (
                        <Link to="/login" onClick={() => setMenuOpen(false)} style={{
                            display: 'block', marginTop: '8px',
                            background: '#FF8C00', color: 'var(--text)', padding: '0.65rem 1.3rem',
                            borderRadius: '0.5rem', textDecoration: 'none', textAlign: 'center',
                            fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.9rem',
                        }}>
                            Log in
                        </Link>
                    ) : (
                        <>
                            {(user.role === 'company' || user.role === 'admin') && (
                                <Link to="/company" onClick={() => setMenuOpen(false)}
                                    style={{ padding: '12px 0', color: '#FF8C00', textDecoration: 'none', fontSize: '15px', fontWeight: '700', borderBottom: '1px solid var(--border)' }}>
                                    My Offers
                                </Link>
                            )}
                            <div onClick={() => { handleAccountClick(); setMenuOpen(false); }}
                                style={{ padding: '12px 0', cursor: 'pointer', color: 'var(--text)', fontSize: '15px', fontWeight: '550' }}>
                                Account
                            </div>
                            <div onClick={() => { handleLogout(); setMenuOpen(false); }}
                                style={{ padding: '12px 0', cursor: 'pointer', color: '#ff0000', fontSize: '15px', fontWeight: '550' }}>
                                Log out
                            </div>
                        </>
                    )}
                </div>
            )}
        </nav>

        {modalOpen && (
            <div onClick={() => setModalOpen(false)} style={{
                position: 'fixed', inset: 0, zIndex: 99999,
                background: 'rgba(0,0,0,0.75)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
            }}>
                <img src="https://img.sanishtech.com/u/3d968a115aab60e9fa11ad64e6a0d4b0.png" alt="" style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: '12px' }} />
            </div>
        )}
        </>
    );
};

export default NavBar;
