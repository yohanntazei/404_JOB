import { useEffect, useState, lazy } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
const Footer = lazy(() => import('../components/home/footer'));
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';

const Register = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [searchParams] = useSearchParams();
    const isCompany = searchParams.get('role') === 'company';
    const [isHovered, setIsHovered] = useState(false);
    const [isHovered2, setIsHovered2] = useState(false);
    const [isHovered3, setIsHovered3] = useState(false);
    const [isHovered4, setIsHovered4] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [status, setStatus] = useState({ loading: false, error: null });


    const [isActivityOpen, setIsActivityOpen] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState({ value: '', label: 'What is your activity ?' });
    const activityOptions = [
        { value: 'student', label: 'Student' },
        { value: 'graduated', label: 'Graduated' },
        { value: 'in-work', label: 'In Work' },
        { value: 'unemployed', label: 'Looking for a Job' },
    ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.custom-select-container')) {
                setIsActivityOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleSelectKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsActivityOpen(!isActivityOpen);
        } else if (e.key === 'Escape') {
            setIsActivityOpen(false);
        }
    };

    const handleOptionKeyDown = (e, opt) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedActivity(opt);
            setIsActivityOpen(false);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        setStatus({ loading: true, error: null });
        try {
            const firstName = formData.get('firstname')?.toString().trim();
            const lastName = formData.get('lastname')?.toString().trim();
            const authData = await authApi.register({
                email: formData.get('email'),
                password: formData.get('password'),
                firstName,
                lastName,
                role: isCompany ? 'company' : 'user',
            });

            login(authData);
            navigate(isCompany ? '/company' : '/search');
        } catch (error) {
            setStatus({ loading: false, error: error.message });
            return;
        }

        setStatus({ loading: false, error: null });
    };

    return (
        <div>
            <Helmet>
                <title>Register</title>
                <meta name="description" content="Register to 404Job" />
            </Helmet>

            <main style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'DM Sans', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>

                <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 'calc(76px + (2 * 16px))' }}>

                    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                        <div style={{ position: 'absolute', top: '-5%', left: '15%', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(255,100,0,0.11) 0%, transparent 65%)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', top: '25%', right: '-8%', width: '550px', height: '550px', background: 'radial-gradient(circle, rgba(255,180,0,0.07) 0%, transparent 65%)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', bottom: '-5%', left: '-5%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(200,70,0,0.07) 0%, transparent 65%)', borderRadius: '50%' }} />
                        <div style={{
                            position: 'absolute', inset: 0,
                            backgroundImage: 'var(--hero-grid1)',
                            backgroundSize: '64px 64px',
                        }} />
                    </div>

                    <div style={{ width: '282px', padding: '30px 0', margin: '0 auto', boxSizing: 'border-box', display: 'block' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '282px', boxSizing: 'border-box' }}>
                            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', fontWeight: 800, lineHeight: 1.06, textAlign: 'center', maxWidth: '960px', animation: 'fadeUp 0.7s 0.1s ease both', letterSpacing: '-0.035em', marginBottom: '40px' }} >
                                Register to 404Job
                            </h3>

                            <p style={{ maxHeight: 0, margin: 0, opacity: 0, transform: 'translateY(-10px)', boxSizing: 'border-box', overflow: 'hidden', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'var(--text-muted)', textAlign: 'center', letterSpacing: '.1px', transition: 'opacity .3s ease-in-out, transform .3s ease-in-out', display: 'block' }}>
                                We've sent a code your inbox.&nbsp;
                                Enter it register.
                            </p>

                            <div style={{ display: 'flex', flexFlow: 'row wrap', gap: '12px', width: '100%', overflow: 'hidden', opacity: 1, transition: 'opacity .3s ease-in-out', }}>
                                <form
                                    onMouseEnter={() => setIsHovered2(true)}
                                    onMouseLeave={() => setIsHovered2(false)}
                                    action="/auth/github" method="post" style={{ display: 'contents' }}>
                                    <input type="hidden" value="" name="authenticity_token" />
                                    <button
                                        onFocus={() => setIsHovered2(true)}
                                        onBlur={() => setIsHovered2(false)}
                                        type="submit"
                                        aria-label="Register with Github"
                                        style={{ WebkitAppearance: 'button', display: 'flex', flexGrow: 1, alignItems: 'center', justifyContent: 'center', height: '44px', padding: '12px 16px', fontSize: '14px', fontWeight: 500, textAlign: 'center', background: isHovered2 ? 'var(--login-input-after)' : 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', transition: 'opacity .3s ease-in-out, color .3s ease-in-out, backgroundColor .3s ease-in-out, transform .1s ease-in-out', color: 'inherit', cursor: 'pointer', textTransform: 'none' }}>
                                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 98 96" style={{ width: '20px', height: '20px', color: 'var(--text-muted)', overflowClipMargin: 'content-box', overflow: 'hidden' }}><path fill="currentColor" fillRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a47 47 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0" clipRule="evenodd"></path></svg>
                                    </button>
                                </form>

                                <form
                                    onMouseEnter={() => setIsHovered3(true)}
                                    onMouseLeave={() => setIsHovered3(false)}
                                    action="/auth/google" method="post" style={{ display: 'contents' }}>
                                    <input type="hidden" value="" name="authenticity_token" />
                                    <button
                                        onFocus={() => setIsHovered3(true)}
                                        onBlur={() => setIsHovered3(false)}
                                        type="submit"
                                        aria-label="Register with Google"
                                        style={{ WebkitAppearance: 'button', display: 'flex', flexGrow: 1, alignItems: 'center', justifyContent: 'center', height: '44px', padding: '12px 16px', fontSize: '14px', fontWeight: 500, textAlign: 'center', background: isHovered3 ? 'var(--login-input-after)' : 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', transition: 'opacity .3s ease-in-out, color .3s ease-in-out, backgroundColor .3s ease-in-out, transform .1s ease-in-out', color: 'inherit', cursor: 'pointer', textTransform: 'none' }}>
                                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" style={{ width: '20px', height: '20px', color: 'var(--text-muted)', overflowClipMargin: 'content-box', overflow: 'hidden' }}><path fill="#4285F4" d="M15.483 8.176c0-.519-.042-1.04-.132-1.551h-7.2v2.94h4.123a3.53 3.53 0 0 1-1.526 2.32v1.907h2.46c1.445-1.33 2.275-3.293 2.275-5.616"></path><path fill="#34A853" d="M8.15 15.632c2.058 0 3.794-.676 5.06-1.843l-2.46-1.907c-.685.465-1.569.729-2.598.729-1.992 0-3.68-1.344-4.286-3.15H1.327v1.966a7.64 7.64 0 0 0 6.822 4.205"></path><path fill="#FBBC04" d="M3.863 9.462a4.57 4.57 0 0 1 0-2.923V4.572H1.328a7.64 7.64 0 0 0 0 6.856z"></path><path fill="#EA4335" d="M8.15 3.387a4.15 4.15 0 0 1 2.928 1.144l2.18-2.18A7.34 7.34 0 0 0 8.148.367a7.63 7.63 0 0 0-6.822 4.207L3.863 6.54c.603-1.81 2.294-3.153 4.286-3.153"></path></svg>
                                    </button>
                                </form>

                                <p style={{ flexGrow: 2, width: '100%', margin: '5px 0 10px', fontSize: '12px', lineHeight: '16px', color: 'var(--text-subtle)', textAlign: 'center', letterSpacing: '.2px', opacity: 1, transition: 'opacity .3s eaase-in-out, max-height .3s ease-in-out', boxSizing: 'border-box', display: 'block', fontWeight: '550' }}> OR
                                </p>

                            </div>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', marginTop: '0px', boxSizing: 'border-box' }}>
                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    <input aria-label="First Name" type="name" name="firstname" placeholder="First Name" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />
                                </div>

                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    <input aria-label="Last Name" type="name" name="lastname" placeholder="Last Name" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />
                                </div>

                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    <input aria-label="Email address" type="email" name="email" placeholder="Email address" autoComplete="email" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important', }} />
                                </div>

                                <div style={{ position: 'relative', display: 'block', boxSizing: 'border-box' }}>
                                    <input aria-label="Password" type="password" name="password" placeholder="Password" required style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', letterSpacing: '.2px', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', transition: 'color .3s ease-in-out border .3s ease', fontFamily: 'inherit', lineHeight: '1.15', margin: 0, overflow: 'clip !important', overflowClipMargin: '0px !important' }} />
                                </div>

                                <div className="custom-select-container" style={{ position: 'relative', width: '100%' }}>
                                    <div
                                        tabIndex={0}
                                        role="combobox"
                                        aria-expanded={isActivityOpen}
                                        aria-haspopup="listbox"
                                        aria-label="What is your activity ?"
                                        onClick={() => setIsActivityOpen(!isActivityOpen)}
                                        onKeyDown={handleSelectKeyDown}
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
                                        <span aria-hidden="true" style={{ fontSize: '12px', transition: 'transform 0.2s', transform: isActivityOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </div>

                                    {isActivityOpen && (
                                        <div
                                            role="listbox"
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
                                                    role="option"
                                                    aria-selected={selectedActivity.value === opt.value}
                                                    tabIndex={0}
                                                    onClick={() => {
                                                        setSelectedActivity(opt);
                                                        setIsActivityOpen(false);
                                                    }}
                                                    onKeyDown={(e) => handleOptionKeyDown(e, opt)}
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

                                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', background: 'var(--bg)', transition: 'transform .3s ease-in-out', boxSizing: 'border-box', fontFamily: '', color: 'var(--text)' }}>
                                    <div
                                        onMouseEnter={() => setIsHovered(true)}
                                        onMouseLeave={() => setIsHovered(false)}
                                        style={{ zIndex: 2, position: 'relative', width: '100%', boxSizing: 'border-box', color: 'var(--text)', }}>

                                        <input
                                            id="Register"
                                            aria-label="Register button"
                                            onFocus={() => setIsHovered(true)}
                                            onBlur={() => setIsHovered(false)}
                                            type="submit"
                                            value={status.loading ? 'Register...' : 'Register'}
                                            disabled={status.loading}
                                            style={{ WebkitAppearance: 'button', position: 'relative', zIndex: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', lineHeight: '20px', color: 'var(--btn-text)', borderRadius: '8px', background: 'var(--btn-bg)', border: '1px solid var(--login-input-muted)', opacity: status.loading ? .65 : .9, transition: 'color .3s ease-in-out, backgroundColor .3s ease-in-out, transform .1s ease in out', margin: 0, cursor: status.loading ? 'not-allowed' : 'pointer' }} />
                                        <span style={{ position: 'absolute', right: 0, left: 0, zIndex: 0, width: '100%', height: '75%', background: 'conic-gradient(from 136.95deg at 50% 50%, #EF8354 -55.68deg, #EF8354 113.23deg, #EF8354 195deg, #82FF9E 304.32deg, #EF8354 473.23deg)', filter: 'blur(32px)', borderRadius: '6px', opacity: isHovered ? 0.6 : 0, transition: 'opacity .3s ease-in-out', transform: 'translateZ(0)', willChange: 'opacity', }}></span>
                                    </div>
                                </div>

                                {status.error && (
                                    <p style={{ color: '#EF4444', fontSize: '13px', lineHeight: '18px', textAlign: 'center' }}>
                                        {status.error}
                                    </p>
                                )}

                                <Link
                                    onMouseEnter={() => setIsHovered4(true)}
                                    onMouseLeave={() => setIsHovered4(false)}
                                    onFocus={() => setIsHovered4(true)}
                                    onBlur={() => setIsHovered4(false)}
                                    to="/login"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '100%',
                                        height: '44px',
                                        padding: '12px 16px',
                                        marginTop: '30px',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        color: isHovered4 ? 'var(--text)' : 'var(--text-muted)',
                                        textAlign: 'center',
                                        letterSpacing: '.2px',
                                        cursor: 'pointer',
                                        border: '1px solid var(--border-subtle)',
                                        borderRadius: '8px',
                                        transition: '.1s ease-in-out',
                                        textDecoration: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                >
                                    Already signed up ? Log in
                                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" className="icon page_arrowRight__4KrB_" style={{ width: '1em', height: '1em', fontSize: 'inherit', display: 'inline-block', transform: isHovered4 ? 'translateX(5px)' : 'none', transition: isHovered4 ? '.3s ease-in-out' : 'none' }}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 4.75 13.25 8m0 0-3.5 3.25M13.25 8H2.75"></path></svg>
                                </Link>
                            </form>

                        </div>
                    </div>
                </div>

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
        
        input:focus-visible, 
        button:focus-visible, 
        [tabindex="0"]:focus-visible, 
        a:focus-visible {
          outline: 1px solid #000 !important;
          outline-offset: 1px !important;
        }
      `}</style>

            </main >
        </div>
    );
};

export default Register;
