// components/navbar.jsx
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useRef, useEffect } from "react";
import { useTheme } from '../context/ThemeContext';

// Main component
const NavBar = () => {
    const { dark, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Function to handle account click
    const handleAccountClick = () => {
        setDropdownOpen(false);
        navigate('/profile');
    };

    // Function to handle logout
    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
    };

    // Common links (not logged /logged)
    const commonLinks = [
        ['You hiring ?', '/Entreprises'],
        ['Blog', '/blog'],
        ['Dashboard', '/dashboard'],
        ['Search a Job', '/search']
    ];


    return (
        // Main navbar
        <nav style={{
            position: 'fixed',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            padding: '16px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--nav-bg)',
            backdropFilter: 'blur(5px)',
            border: 'var(--nav-border)',
            transition: 'all 0.4s',
            borderRadius: '16px',
            boxShadow: 'var(--nav-box-shadow)',
            marginTop: '12px',
            maxWidth: '1584px',
            width: '95%',
            height: '76px',
            overflow: 'visible',
            fontFamily: 'Syne, sans-serif'
        }}>
            {/* Logo */}
            <Link to="/" style={{ textDecoration: 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.72rem', color: '#FF8C00', textShadow: '0 0 14px rgba(255,140,0,0.65)', letterSpacing: '0.05em' }}>404</span>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '1rem', fontWeight: 700, color: 'var(--text)' }}>Job</span>
                </div>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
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
                            borderRadius: '0.5rem', textDecoration: 'none',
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
                        {/* If user is logged */}
                        {/* -> Avatar(account) + dropdown */}
                        <div
                            onClick={() => setDropdownOpen(!dropdownOpen)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                                {/* Options */}
                                {/* -> Account Settings */}
                                <div onClick={handleAccountClick} style={{ padding: '10px', cursor: 'pointer' }}>Account</div>
                                {/* -> Log out */}
                                <div onClick={handleLogout} style={{ padding: '10px', cursor: 'pointer', color: '#ff0000' }}>Log out</div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </nav>
    );
};

export default NavBar;