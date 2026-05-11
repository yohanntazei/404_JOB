import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CTA from '../components/cta';
import Footer from '../components/footer';


const Dashboard = () => {


    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>










            {/* FOOTER */}
            < Footer />

            <style>{`
            @keyframes rotateGlow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(0deg); }
            }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(255,140,0,0.22); }
        html { scroll-behavior: smooth; }
        
      `}</style>

        </div >
    );
};

export default Dashboard;