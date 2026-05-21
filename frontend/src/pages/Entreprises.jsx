import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/home/footer';
import { Helmet } from 'react-helmet-async';
import { authApi } from '../services/api';
import { useAuth } from '../context/AuthContext';


const Entreprises = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isHovered, setIsHovered] = useState(false);
    const [isHovered4, setIsHovered4] = useState(false);
    const [isActivityOpen, setIsActivityOpen] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState({ value: '', label: 'What is your occupation ?' });
    const [formError, setFormError] = useState(null);
    const [formLoading, setFormLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setFormError(null);
        setFormLoading(true);
        try {
            const authData = await authApi.register({
                email: data.get('email'),
                password: data.get('password'),
                firstName: data.get('firstname'),
                lastName: data.get('lastname'),
                role: 'company',
            });
            login(authData);
            navigate('/company');
        } catch (err) {
            setFormError(err.message);
        } finally {
            setFormLoading(false);
        }
    };

    // BCKEND
    const activityOptions = [
        { value: 'hr', label: 'RRH' },
        { value: 'manager', label: 'Manager' },
        { value: 'cto', label: 'Departement Chief' },
        { value: 'vice-president', label: 'Vice President' },
        { value: 'ceo', label: 'CEO' },

    ];


    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.custom-select-container')) {
                setIsActivityOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <div>
            <Helmet>
                <title>Recruit</title>
                <meta name="description" content="Recruit as an entreprise on 404Job" />
            </Helmet>

            <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'DM Sans', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>


                {/* HERO */}
                <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 'calc(76px + (2 * 16px))' }}>

                    {/* Orbites */}
                    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                        <div style={{ position: 'absolute', top: '-5%', left: '15%', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(255,100,0,0.11) 0%, transparent 65%)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', top: '25%', right: '-8%', width: '550px', height: '550px', background: 'radial-gradient(circle, rgba(255,180,0,0.07) 0%, transparent 65%)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', bottom: '-5%', left: '-5%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(200,70,0,0.07) 0%, transparent 65%)', borderRadius: '50%' }} />
                        {/* Grid */}
                        <div style={{
                            position: 'absolute', inset: 0,
                            backgroundImage: 'var(--hero-grid1)',
                            backgroundSize: '64px 64px',
                        }} />
                    </div>

                    {/* RECRUIT FORM */}
                    <div style={{ width: '282px', padding: '30px 0', margin: '0 auto', boxSizing: 'border-box', display: 'block' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '282px', boxSizing: 'border-box' }}>
                            {/* Register Title */}
                            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', fontWeight: 800, lineHeight: 1.06, textAlign: 'center', maxWidth: '960px', animation: 'fadeUp 0.7s 0.1s ease both', letterSpacing: '-0.035em', marginBottom: '40px' }} >
                                Recruit on 404Job
                            </h3>

                            <p style={{ maxHeight: 0, margin: 0, opacity: 0, transform: 'translateY(-10px)', boxSizing: 'border-box', overflow: 'hidden', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'var(--text-muted)', textAlign: 'center', letterSpacing: '.1px', transition: 'opacity .3s ease-in-out, transform .3s ease-in-out', display: 'block' }}>
                                We've sent a code your inbox.&nbsp;
                                Enter it register.
                            </p>


                            {/* Recruit Inputs */}
                            <form id="ReruitForm" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', marginTop: '0px', boxSizing: 'border-box' }}>

                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    {/* First Name Input */}
                                    <input type="name" name="firstname" placeholder="First Name" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', outline: 'none', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />

                                </div>
                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    {/* Last Name Input */}
                                    <input type="name" name="lastname" placeholder="Last Name" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', outline: 'none', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />

                                </div>
                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    {/* Email Input */}
                                    <input type="email" name="email" placeholder="Email address" autoComplete="email" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', outline: 'none', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />

                                </div>
                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    {/* Password Input */}
                                    <input type="password" name="password" placeholder="Password" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', outline: 'none', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important' }} />

                                </div>
                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    {/* Company Input */}
                                    <input type="name" name="compagny" placeholder="Compagny Name" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', outline: 'none', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />

                                </div>
                                {/* Occupation selector */}
                                <div className="custom-select-container" style={{ position: 'relative', width: '100%' }}>
                                    {/* Trigger button */}
                                    <div
                                        onClick={() => setIsActivityOpen(!isActivityOpen)}
                                        style={{
                                            width: '100%',
                                            height: '42px',
                                            padding: '8px 12px',
                                            fontSize: '14px',
                                            fontWeight: '500',
                                            color: 'var(--text)',
                                            background: 'var(--login-input-muted)',
                                            border: '1px solid var(--login-input-muted)',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            boxSizing: 'border-box',
                                            transition: 'border-color 0.2s'
                                        }}
                                    >
                                        {selectedActivity.label}
                                        <span style={{ fontSize: '12px', transition: 'transform 0.2s', transform: isActivityOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </div>

                                    {/* Dropdown Activity */}
                                    {isActivityOpen && (
                                        <div
                                            style={{
                                                position: 'absolute',
                                                top: 'calc(100% + 4px)',
                                                left: 0,
                                                right: 0,
                                                background: 'var(--bg)',
                                                border: '1px solid var(--border-subtle)',
                                                borderRadius: '8px',
                                                boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                                                zIndex: 10,
                                                overflow: 'hidden'
                                            }}
                                        >
                                            {activityOptions.map(opt => (
                                                <div
                                                    key={opt.value}
                                                    onClick={() => {
                                                        setSelectedActivity(opt);
                                                        setIsActivityOpen(false);
                                                    }}
                                                    style={{
                                                        padding: '10px 12px',
                                                        cursor: 'pointer',
                                                        color: 'var(--text)',
                                                        transition: 'background 0.2s',
                                                        backgroundColor: selectedActivity.value === opt.value ? 'rgba(255,140,0,0.2)' : 'transparent',
                                                        borderBottom: '1px solid var(--border-subtle)'
                                                    }}
                                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
                                                    onMouseLeave={e => {
                                                        if (selectedActivity.value !== opt.value) e.currentTarget.style.backgroundColor = 'transparent';
                                                        else e.currentTarget.style.backgroundColor = 'rgba(255, 140, 0, 0.51)';
                                                    }}
                                                >
                                                    {opt.label}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', background: 'var(--bg)', transition: 'transform .3s ease-in-out', boxSizing: 'border-box', fontFamily: '', color: 'var(--text)' }}>

                                    <div
                                        onMouseEnter={() => setIsHovered(true)}
                                        onMouseLeave={() => setIsHovered(false)}
                                        style={{ zIndex: 2, position: 'relative', width: '100%', boxSizing: 'border-box', color: 'var(--text)', }}>

                                        {formError && <p style={{ color: '#EF4444', fontSize: '13px', marginBottom: '4px' }}>{formError}</p>}
                                        <input type="submit" value={formLoading ? 'Registering...' : 'Register'} disabled={formLoading} style={{ WebkitAppearance: 'button', position: 'relative', zIndex: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', lineHeight: '20px', color: 'var(--btn-text)', borderRadius: '8px', background: 'var(--btn-bg)', border: '1px solid var(--login-input-muted)', opacity: .9, transition: 'color .3s ease-in-out, backgroundColor .3s ease-in-out, transform .1s ease in out', margin: 0, cursor: 'pointer' }} />
                                        <span style={{ position: 'absolute', right: 0, left: 0, zIndex: 0, width: '100%', height: '75%', background: 'conic-gradient(from 136.95deg at 50% 50%, #EF8354 -55.68deg, #EF8354 113.23deg, #EF8354 195deg, #82FF9E 304.32deg, #EF8354 473.23deg)', filter: 'blur(32px)', borderRadius: '6px', opacity: isHovered ? 0.6 : 0, transition: 'opacity .3s ease-in-out', transform: 'translateZ(0)', willChange: 'opacity', }}></span>

                                    </div>

                                </div>

                                {/* Login */}
                                <Link
                                    onMouseEnter={() => setIsHovered4(true)}
                                    onMouseLeave={() => setIsHovered4(false)}

                                    to="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '44px', padding: '12px 16px', marginTop: '30px', fontSize: '14px', fontWeight: '500', color: isHovered4 ? 'var(--text)' : 'var(--text-muted)', textAlign: 'center', letterSpacing: '.2px', cursor: 'pointer', border: '1px solid var(--border-subtle)', borderRadius: '8px', transition: isHovered4 ? '.1s ease-in-out' : 'none', transitionTimingFunction: 'ease-in-out, ease-in-out', transform: isHovered4 ? '.3s ease-in-out' : 'none', transitionProperty: 'color, transform', textDecoration: 'none', boxSizing: 'border-box' }}>
                                    Already signed up ? Log in

                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" className="icon page_arrowRight__4KrB_" style={{ width: '1em', height: '1em', fontSize: 'inherit', display: 'inline-block', transform: isHovered4 ? 'translateX(5px)' : 'none', transition: isHovered4 ? '.3s ease-in-out' : 'none' }}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 4.75 13.25 8m0 0-3.5 3.25M13.25 8H2.75"></path></svg>
                                </Link>

                            </form>

                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <Footer />

                <style>{`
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
        </div>
    );
};

export default Entreprises;