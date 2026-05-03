// components/cta.jsx

import React from "react";
import { Link } from 'react-router-dom';

const CTA = () => {
    return (
        < section style={{ padding: '7rem 2rem', position: 'relative', overflow: 'hidden' }}>

            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,100,0,0.09) 0%, transparent 60%)', pointerEvents: 'none' }} />

            <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>

                <div
                    style={{
                        display: 'inline-block',
                        fontFamily: "'Press Start 2P', monospace", fontSize: '0.58rem',
                        color: 'var(--nav-log-btn)', border: '1px solid rgba(255,140,0,0.22)',
                        padding: '0.5rem 1rem', borderRadius: '0.25rem',
                        marginBottom: '2rem', letterSpacing: '0.1em',
                        textShadow: '0 0 10px rgba(255,140,0,0.5)',
                    }}>&gt; READY_
                </div>
                {/* CTA Title */}
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'var(--text)', lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.03em' }}>
                    Your Next Job Is<br />
                    ALREADY HERE.
                </h2>
                {/* CTA Description */}
                <p style={{ color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', marginBottom: '2.25rem', lineHeight: 1.75 }}>
                    Sign up, Browse Jobs, Be Hired !
                </p>
                {/* CTA Action */}
                <div className="glow-rotating-wrapper">
                    <Link to="/register" className="glow-rotating-link"
                        onMouseEnter={e => {
                            e.currentTarget.style.transform = 'translateY(-0.5px)';
                            e.currentTarget.style.boxShadow = '0 0 60px rgba(255,140,0,0.5)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.transform = 'none';
                            e.currentTarget.style.boxShadow = 'none';
                        }}>
                        Create an account
                    </Link>
                </div>

            </div>

        </section >

    );
}

export default CTA;
