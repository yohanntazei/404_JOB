// components/navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from '../context/ThemeContext';

const NavBar = () => {
    const { dark, toggleTheme } = useTheme();

    return (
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
            overflow: 'visible'
        }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
                <div
                    style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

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

                {[['You hiring ?', '/entreprises'], ['Blog', '/blog'], ['Search a Job', '/search'], ['Register', '/register']].map(([label, to]) => (
                    <Link key={to} to={to} style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s', fontWeight: '550' }}
                        onMouseEnter={e => e.target.style.color = 'var(--text)'}
                        onMouseLeave={e => e.target.style.color = 'var(--text-subtle)'}>{label}</Link>
                ))}
                <Link to="/login" style={{
                    background: '#FF8C00', color: 'var(--text)', padding: '0.5rem 1.3rem',
                    borderRadius: '0.5rem', textDecoration: 'none',
                    fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.875rem',
                    transition: 'all 0.2s',
                }}
                    onMouseEnter={e => { e.target.style.background = 'var(--nav-log-btn-hover)'; e.target.style.boxShadow = 'none'; }}
                    onMouseLeave={e => { e.target.style.background = 'var(--nav-log-btn)'; e.target.style.boxShadow = 'none'; }}>
                    Log in
                </Link>
            </div>
        </nav>
    );
}

export default NavBar;