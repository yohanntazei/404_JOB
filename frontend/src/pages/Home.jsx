import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useRef } from "react";
import Footer from '../components/home/footer';
import Selector from '../components/home/selector';
import Carousel from '../components/home/carousel';
import CTA from '../components/home/cta';
import './home.css';
import { Helmet } from 'react-helmet-async';


const TAGS = ['React', 'Node.js', 'Python', 'DevOps', 'Cybersecurity', 'Data', 'Cloud', 'AI/ML', 'Fullstack', 'TypeScript', 'Go', 'Rust'];

const StatCard = ({ value, label }) => (
    <div style={{ borderLeft: '2px solid rgba(255,140,0,0.3)', paddingLeft: '1.5rem' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '2.2rem', fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>{value}</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: 'var(--text-subtle)', marginTop: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</div>
    </div>
);


const Home = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeCategory, setActiveCategory] = useState('Software');
    const carouselRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div>
            <Helmet>
                <title>404Job</title>
                <meta name="description" content="404Job, your next job will not be an error." />
            </Helmet>
            <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>



                {/* HERO */}
                <header style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8rem 2rem 5rem' }}>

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

                    {/* Headline */}
                    <h1 style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: 'clamp(2.8rem, 7.5vw, 6.5rem)',
                        fontWeight: 800,
                        lineHeight: 1.06,
                        textAlign: 'center',
                        maxWidth: '960px',
                        animation: 'fadeUp 0.7s 0.1s ease both',
                        letterSpacing: '-0.035em',
                    }}>
                        <span style={{ color: 'var(--text)' }}>Your next job</span>
                        <br />
                        <span style={{ WebkitTextStroke: '1.5px var(--surface-hover)', color: 'var(--surface-hover)' }}>will not be an error</span>
                        <span style={{
                            fontFamily: "'Press Start 2P', monospace",
                            fontSize: '0.45em',
                            marginLeft: '0.15em',
                            verticalAlign: 'super',
                            color: '#FF8C00',
                            textShadow: '0 0 24px rgba(255,140,0,0.9)',
                            animation: 'blink 1.1s step-end infinite',
                        }}>_404</span>
                    </h1>

                    <p style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
                        color: 'var(--text)',
                        maxWidth: '500px',
                        textAlign: 'center',
                        lineHeight: 1.75,
                        marginTop: '1.75rem',
                        marginBottom: '2.5rem',
                        animation: 'fadeUp 0.7s 0.2s ease both',
                    }}>
                        {/* Hook-up setence */}
                    </p>

                    <div style={{ display: 'flex', gap: '0.875rem', animation: 'fadeUp 0.7s 0.3s ease both', flexWrap: 'wrap', justifyContent: 'center' }}>

                        <Link to="/search" style={{
                            display: 'flex', flexWrap: 'nowrap',
                            background: '#FF8C00', color: 'var(--text)',
                            padding: '0.875rem 2.25rem',
                            borderRadius: '100px', textDecoration: 'none',
                            fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.95rem',
                            boxShadow: '0 0 30px rgba(255,140,0,0.2)',
                            transition: 'all 0.2s', letterSpacing: '0.01em',
                        }}
                            onMouseEnter={e => { e.target.style.background = '#FF8C00'; e.target.style.boxShadow = '0 0 60px rgba(255,140,0,0.5)'; e.target.style.transform = 'none'; }}
                            onMouseLeave={e => { e.target.style.background = '#FF8C00'; e.target.style.boxShadow = '0 0 30px rgba(255,140,0,0.2)'; e.target.style.transform = 'none'; }}>
                            Looking for a Job →
                        </Link>

                    </div>
                </header>

                {/* STATS */}
                <section className="home-stats" style={{
                    borderTop: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                    padding: '3.5rem 2rem',
                    display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap',
                    background: 'var(--home-stats-bg)', fontWeight: '550'
                }}>
                    <StatCard value="100+" label="Offers" />
                    <StatCard value="< 5s" label="Quick as never" />
                    <StatCard value="500 MB" label="Max Local Model" />
                    <StatCard value="1 req/s" label="Rate limit" />
                </section>

                {/* FEATURES */}
                <div className="home-features-wrapper" style={{ maxWidth: '100vw', padding: '224px 24px', position: 'relative', overflowX: 'hidden', boxSizing: 'border-box', display: 'block' }}>

                    {/* Feature 1 : All-in-one */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scrollbarWidth: 'none', boxSizing: 'border-box' }}>
                        {/* Title */}
                        <div style={{ textAlign: 'center', marginBottom: '64px', scrollMarginTop: 'calc(76px + (2 * 16px))', boxSizing: 'border-box', color: 'var(--text)' }}>

                            <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'center' }}>
                                Take Shortcuts, Not Detours.
                            </h2>
                            {/* Description */}
                            <p style={{ color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '550', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                One interface, everything you need to find a job.
                            </p>

                        </div>


                        {/* Feature 1 : All-in-one Illustration */}
                        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', }}>

                            {/* Glow background */}
                            <div style={{
                                position: 'absolute',
                                inset: '-40px -90px',
                                filter: 'blur(20px)',
                                transform: 'translateZ(0)',
                                background: 'radial-gradient(40% 147% at 50% 46.2%, rgba(255, 189, 119, 0.2) 5%, rgba(255, 208, 154, 0.11) 60%, rgba(255, 251, 192, 0) 140%)',
                                boxSizing: 'border-box',
                                pointerEvents: 'none',
                                alignItems: 'center'
                            }} />

                            {/* Image container */}
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '1151px',
                                padding: '.8px',
                                background: 'radial-gradient(85.77% 49.97% at 51% 5.12%, rgba(255,150,150,.11) 0, rgba(222,226,255,.08) 45.83%, rgba(241,242,255,.02) 100%), rgba(0,0,0,.44)',
                                backdropFilter: 'blur(2px)',
                                border: '1px solid var(--btn-bg)',
                                boxShadow: '0 0 40px 20px rgba(255,255,255,.03), inset 0 .5px 0 0 rgba(255,255,255,.3)',
                                transform: 'translateZ(0)',
                                boxSizing: 'border-box',
                                borderRadius: '12px',
                                overflow: 'hidden',
                            }}>
                                {/* Image Feature 1 */}
                                <img
                                    src="/home.png"
                                    alt="Everything all-in-one"
                                    loading="lazy"
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        height: 'auto',
                                        borderRadius: '10px',
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Feature 2 : Skills */}
                    <div className="feature2-grid" style={{ display: 'grid', gap: '85px', width: '1400px', maxWidth: '150%', margin: '0 auto', overflow: 'hidden', boxSizing: 'border-box', gridTemplateRows: 'auto', gridTemplateColumns: '440px auto', marginTop: '300px' }}>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', alignItems: 'flex-start', justifyContent: 'center', maxWidth: '320px', padding: '24px', background: 'linear-gratient(to bottom, transparent, transparent 50%', boxSizing: 'border-box' }}>

                            <div style={{ scrollMarginTop: 'calc(76px + (2 * 16px))', boxSizing: 'border-box', display: 'block' }}>
                                {/* Title */}
                                <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                    Add your Skills.
                                </h2>
                                {/* Description */}
                                <p style={{ color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '550', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'left' }}>
                                    Stand-out by showing what you capable of.
                                </p>
                            </div>

                            {/* Tag pills */}
                            <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0', flexWrap: 'wrap', justifyContent: 'left', animation: 'fadeUp 0.7s 0.45s ease both', maxWidth: '620px' }}>
                                {TAGS.map(tag => (
                                    <span key={tag} style={{
                                        background: 'var(--tags-pils-bg)',
                                        border: '1px solid var(--border)',
                                        color: 'var(--text-subtle)',
                                        padding: '0.28rem 0.85rem',
                                        borderRadius: '9999px',
                                        fontSize: '0.78rem',
                                        fontFamily: "'DM Sans', sans-serif",
                                        cursor: 'pointer', transition: 'all 0.2s',
                                    }}

                                        onMouseEnter={e => { e.target.style.borderColor = '#BC77EC'; e.target.style.color = '#7D3EE4'; }}
                                        onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-subtle)'; }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Image Feature 2 */}
                        <div className="feature2-img" style={{ height: '150%', maxWidth: '150%', paddingLeft: '24px', overflow: 'hidden', boxSizing: 'border-box', display: 'block' }}>

                            <img src="/skills.png" alt="Skills" loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '10px', minWidth: '679px', transform: 'scale(1.5) rotate(25deg)', transformOrigin: 'center center' }} />

                        </div>
                    </div>

                    {/* Feature 3 : Browse Jobs */}
                    <div className="feature3-section" style={{ rowGap: '40px', columnGap: '40px', padding: '224px 0px 224px 0px', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '100%', marginRight: '400px', overflow: 'hidden', boxSizing: 'border-box' }}>
                        {/* Feature 3 : Container Top */}
                        <div className="feature3-top" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 'calc(1400px + 0px)', margin: '0 auto 0 auto', boxSizing: 'border-box' }}>
                            {/* Feature 3 : Title + Desc */}
                            <div style={{ maxWidth: '480px', padding: '0 24px', boxSizing: 'border-box', display: 'block' }}>
                                {/* Title */}
                                <div style={{ scrollMarginTop: 'calc(76px + (2 * 16px))', boxSizing: 'border-box', display: 'block' }}>
                                    <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                        Find the Right Job for You.
                                    </h2>
                                    {/* Description */}
                                    <p style={{ color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '550', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'left' }}>
                                        Browse the one that suits you <br />without being lost with hundred of them.
                                    </p>
                                </div>
                            </div>
                            {/* Feature 3 : Selector + Carousel */}
                            {/* Category Selectory */}
                            <Selector onTabChange={setActiveCategory} initialTab={activeCategory} />
                        </div>
                        <div style={{ position: 'relative', width: '100%', maxWidth: '2000px', margin: '0 auto', boxSizing: 'border-box', }}>
                            <div style={{ padding: '40px 24px', margin: 'calc(-1 * 40px) 0', position: 'relative', width: '100%', overflowX: 'auto', overscrollBehaviorX: 'contain', scrollSnapType: 'x mandatory', scrollPadding: '24px', scrollbarWidth: 'none', boxSizing: 'border-box', }}>
                                {/* Carousel */}
                                <div style={{ maxWidth: '7502px', height: '600', padding: '32px 0', margin: '0 auto', boxSizing: 'border-box', }}>
                                    <Carousel ref={carouselRef} category={activeCategory} />
                                </div>
                            </div>
                        </div>
                        {/* Feature 3 : Link to /Search + Accessibility for scroll */}
                        <div className="feature3-bottom" style={{ padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 'calc(1400px + 0px)', margin: '0 auto', boxSizing: 'border-box' }}>

                            {/* Link to /search */}
                            <div style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box' }}>

                                <Link
                                    onMouseEnter={() => setIsHovered(true)}
                                    onMouseLeave={() => setIsHovered(false)}
                                    to="/search"
                                    style={{
                                        display: 'inline-flex',
                                        gap: '3px',
                                        alignItems: 'center',
                                        width: '100%',
                                        height: '44px',
                                        padding: '12px 16px',
                                        fontSize: '16px',
                                        fontWeight: '550',
                                        lineHeight: '140%',
                                        color: isHovered ? 'var(--text)' : 'var(--text-muted)',
                                        textAlign: 'center',
                                        letterSpacing: '.3px',
                                        cursor: 'pointer',
                                        transition: 'color .3s ease',
                                        textDecoration: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                >
                                    Browse All The Jobs

                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" className="icon page_arrowRight__4KrB_" style={{ width: '1em', height: '1em', fontSize: 'inherit', display: 'inline-block', transform: isHovered ? 'translateX(5px)' : 'none', transition: isHovered ? '.3s ease-in-out' : 'none' }}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 4.75 13.25 8m0 0-3.5 3.25M13.25 8H2.75"></path></svg>
                                </Link>

                            </div>
                            {/* Accessibility for scroll */}
                            <div style={{ display: 'flex', gap: '12px', boxSizing: 'border-box' }}>
                                {/* Left Button */}
                                <button
                                    onClick={() => carouselRef.current.scrollLeft()}
                                    style={{
                                        display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center', padding: '20px', color: 'var(--text)', cursor: 'pointer',
                                        background: 'var(--background-selector)', border: '1px solid var(--border-subtle)', borderRadius: '86px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', WebkitAppearance: 'button', textTransform: 'none', margin: '0', boxSizing: 'border-box', transition: 'color .3s ease'
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" style={{ color: 'var(--text)', width: '16px', height: '16px', overflowClipMargin: 'content-box', overflow: 'hidden' }}><path stroke="var(--text)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.25 12.25 5.75 8l4.5-4.25" ></path></svg>
                                </button>
                                {/* Right Button */}
                                <button
                                    onClick={() => carouselRef.current.scrollRight()}
                                    style={{
                                        display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center', padding: '20px', color: 'var(--text)', cursor: 'pointer',
                                        background: 'var(--background-selector)', border: '1px solid var(--border-subtle)', borderRadius: '86px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', WebkitAppearance: 'button', textTransform: 'none', margin: '0', boxSizing: 'border-box', transition: 'color .3s ease'
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 16 16"
                                        style={{ color: 'var(--text)', width: '16px', height: '16px', overflowClipMargin: 'content-box', overflow: 'hidden' }}>
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5.75 3.75 10.25 8l-4.5 4.25" />
                                    </svg>
                                </button>

                            </div>

                        </div>

                    </div>

                    {/* Feature 4 : Offers */}
                    <div className="feature4-section" style={{ padding: '50px 24px', position: 'relative', maxWidth: '100%', overflowX: 'hidden', boxSizing: 'border-box', display: 'block' }}>
                        {/* Feature 4 : Wrapper */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', maxWidth: '1204px', margin: '0 auto', boxSizing: 'border-box' }}>

                            <div style={{ textAlign: 'center', maxWidth: '510px', margin: '0 auto', scrollMarginTop: 'calc(76px + (2 * 16px)', boxSizing: 'border-box', display: 'block', }}>
                                {/* Title */}
                                <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'center' }}>
                                    Offers Right Away.
                                </h2>
                                {/* Description */}
                                <p style={{ color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '550', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                    Simple and clear offers details <br />to never lose sight of what you're loooking for.
                                </p>

                            </div>
                            {/* Grid Wrapper */}
                            <div className="feature4-grid" style={{ gridTemplateAreas: '"top top" "left right"', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto auto', gap: '40px', boxSizing: 'border-box' }}>

                                {/* Feature 4 : Top Wrapper */}
                                <div style={{ position: 'relative', gridArea: 'top', boxSizing: 'border-box', display: 'block' }}>
                                    {/* Backgound backdrop / shadow / blur */}
                                    <div

                                        style={{ position: 'absolute', inset: '-13px 24px', zIndex: '-1', filter: 'blur(37.5px)', transform: 'translateZ(0)', boxSizing: 'border-box', display: 'block', }}>

                                        <div style={{ position: 'absolute', inset: '0', zIndex: '-1', clipPath: 'polygon(0 0, 50% 14%, 100% 0, 92% 50%, 100% 100%, 50% 86%, 0 100%, 8% 50%)', content: '', background: 'var(--background-backdrop)', boxSizing: 'border-box', top: '-160%', right: '-5%', color: 'transparent', pointerEvents: 'none' }}>

                                        </div>

                                    </div>
                                    {/* Top Card */}
                                    <div style={{ overflow: 'hidden', background: 'var(--background-selector)', border: '1px solid var(--border-strong)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 var(--border-strong)', boxSizing: 'border-box', display: 'block' }}>
                                        {/* Wrapper */}
                                        <div style={{ gridAutoFlow: 'column', position: 'relative', display: 'grid', height: '100%', paddingTop: 0, borderRadius: '-1', boxSizing: 'border-box' }}>
                                            {/* Texts */}
                                            <div style={{ gridRow: '1', zIndex: '1', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start', justifyContent: 'center', padding: '24px', boxSizing: 'border-box' }}>
                                                {/* Title */}
                                                <h5 style={{ display: 'inline-flex', gap: '16px', fontSize: '18px', fontStyle: 'normal', fontWeight: '550', lineHeight: 'normal', color: 'var(--text)', letterSpacing: '.2px', margin: 0, boxSizing: 'border-box', marginInlineStart: '0px', marginInlineEnd: '0px' }}> Offers Details <br />The Way You Need Them.

                                                </h5>
                                                {/* Description */}
                                                <p style={{ fontSize: '14px', fontStyle: 'normal', fontWeight: '50', lineHeight: '160%', color: '#6a6b6c', letterSpacing: '.2px', margin: 0, boxSizing: 'border-box', marginInlineStart: '0px', marginInlineEnd: '0px', display: 'block' }}> Tired of looking for details,<br /> we show them directly so you don't have to.

                                                </p>


                                            </div>
                                            {/* Illustration */}
                                            <img
                                                src="/offers-img.png" alt="Offers clears and simple" loading="lazy"
                                                style={{ display: 'block', maxWidth: '100%', height: 'auto', boxSizing: 'border-box', width: '100%', overflowClipMargin: 'content-box', overflow: 'clip', aspectRatio: 'auto auto / auto', margin: 0 }} />


                                        </div>

                                    </div>

                                </div>

                                {/* Feature 4 : Left Card Wrapper */}
                                <div style={{ overflow: 'hidden', background: 'var(--background-selector)', border: '1px solid var(--border-strong)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 var(--border-strong)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gridArea: 'left' }}>
                                    {/* Above video */}
                                    <video
                                        style={{ color: 'transparent', alignSelf: 'flex-end', maskImage: 'linear-gradient(180deg, #d9d9d9 73.71%, rgba(217, 217, 217, 0) 91.16%)', display: 'block', maxWidth: '100%', height: 'auto', width: '582px', aspectRatio: 'auto 582 / auto', overflowClipMargin: 'content-box', overflow: 'clip' }}
                                        src="/compagny-video.mp4" alt="" loading="lazy" loop autoPlay muted />
                                    {/* Texts */}
                                    <div style={{ maxWidth: '399px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start', justifyContent: 'center', padding: '24px', boxSizing: 'border-box', }}>
                                        {/* Title */}
                                        <h5
                                            style={{ display: 'inline-flex', gap: '16px', fontSize: '18px', fontStyle: 'normal', fontWeight: '550', lineHeight: 'normal', color: 'var(--text)', letterSpacing: '.2px', margin: 0, boxSizing: 'border-box', marginInlineStart: '0px', marginInlineEnd: '0px' }}> Your Compagny <br />Could Be One Of Them.

                                        </h5>
                                        {/* Description */}
                                        <p
                                            style={{ fontSize: '14px', fontStyle: 'normal', fontWeight: '50', lineHeight: '160%', color: '#6a6b6c', letterSpacing: '.2px', margin: 0, boxSizing: 'border-box', marginInlineStart: '0px', marginInlineEnd: '0px', display: 'block' }}> You just happen to be, <br />in the best place to find your next occupation.

                                        </p>

                                    </div>

                                </div>

                                {/* Feature 4 : Right Card Wrapper */}
                                <div style={{ overflow: 'hidden', background: 'var(--background-selector)', border: '1px solid var(--border-strong)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 var(--border-strong)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gridArea: 'right' }}>

                                    {/* Wrapper Illustration + Interactivity */}
                                    <div style={{ position: 'relative', width: 'fit-content' }}>

                                        {/* Background Image */}
                                        <img
                                            style={{ color: 'transparent', alignSelf: 'flex-end', display: 'block', maxWidth: '100%', height: 'auto', width: '582px', aspectRatio: 'auto 582 / auto', overflowClipMargin: 'content-box', overflow: 'clip', zIndex: '0', maskImage: 'linear-gradient(180deg, #d9d9d9 86%, rgba(217, 217, 217, 0) 120%)' }}
                                            src="/quotes-bg.png" alt="Quotes of our users." loading="lazy">

                                        </img>

                                        {/* Interactive texts Wrapper */}
                                        <div style={{ position: 'absolute', top: 0, left: '20px', right: '20px', minWidth: '380px', height: '100%', maxHeight: '278px', display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'space-between', gap: '0', padding: '20px', boxSizing: 'border-box', margin: '0 auto', overflow: 'auto', overflowX: 'hidden', overflowY: 'auto', scrollSnapType: 'y mandatory', scrollbarWidth: 'none' }}>

                                            {/* Texts Container */}
                                            <div style={{ maxWidth: '90%', fontSize: '18px', fontStyle: 'normal', fontWeight: '550', lineHeight: '160%', letterSpacing: '.2px', boxSizing: 'border-box', display: 'block', gap: '80px', padding: '24px', color: '#acacad', maxHeight: '300px' }}>

                                                {/* Spans texts */}
                                                {/* Span 1 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer', boxSizing: 'border-box' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    Finding a job as never been that easy. &nbsp;
                                                </span>
                                                {/* Span 2 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer', boxSizing: 'border-box' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    All details known make the task simple. &nbsp;
                                                </span>
                                                {/* Span 3 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer', boxSizing: 'border-box' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    Navigation is smooth. &nbsp;
                                                </span>
                                                {/* Span 4 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    It's that simple WOW! &nbsp;
                                                </span>
                                                {/* Span 5 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer', boxSizing: 'border-box' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    A simple search and I found offers directly. &nbsp;
                                                </span>
                                                {/* Span 6 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    Amazing. &nbsp;
                                                </span>
                                                {/* Span 7 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer', boxSizing: 'border-box' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    Don't need to overthink, 404 got the "Job" done. &nbsp;
                                                </span>
                                                {/* Span 8 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    The Blog helped me upgrade my Resume to Next Level. &nbsp;
                                                </span>
                                                {/* Span 9 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    Swift, strong, simple. &nbsp;
                                                </span>
                                                {/* Span 10 */}
                                                <span
                                                    style={{ transition: 'color .2s', cursor: 'pointer' }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                    onMouseLeave={e => e.currentTarget.style.color = '#acacad'}>
                                                    And much, much more. &nbsp;
                                                </span>

                                            </div>
                                        </div>


                                    </div>

                                    {/* Container Texts */}
                                    <div style={{ maxWidth: '399px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start', justifyContent: 'center', padding: '24px', boxSizing: 'border-box', }}>

                                        {/* Title */}
                                        <h5 style={{ display: 'inline-flex', gap: '16px', fontSize: '18px', fontStyle: 'normal', fontWeight: '550', lineHeight: 'normal', color: 'var(--text)', letterSpacing: '.2px', margin: 0, boxSizing: 'border-box', marginInlineStart: '0px', marginInlineEnd: '0px' }}> "404Job Helped Me<br /> Finding My Way Out".

                                        </h5>

                                        {/* Description */}
                                        <p style={{ fontSize: '14px', fontStyle: 'normal', fontWeight: '50', lineHeight: '160%', color: '#6a6b6c', letterSpacing: '.2px', margin: 0, boxSizing: 'border-box', marginInlineStart: '0px', marginInlineEnd: '0px', display: 'block' }}> - Quentin, 21 <br />Got a job as IT Desk with 404Job.

                                        </p>


                                    </div>

                                </div>

                            </div>

                        </div>

                    </div >

                    {/* Feature 6 : Dashboard */}
                    <div className="feature6-section" style={{ position: 'relative', maxWidth: 'calc(1204px + 48px)', padding: '168px 24px', margin: '0 auto', overflowX: 'hidden', boxSizing: 'border-box', display: 'block' }}>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center', marginBottom: '40px', boxSizing: 'border-box' }}>
                            {/* Feature 6 : Top Title Container */}
                            <div style={{ textAlign: 'center', boxSizing: 'border-box', display: 'block' }}>
                                {/* Title */}
                                <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'center' }}>
                                    Dashboard to Help You Out.
                                </h2>
                                {/* Description */}
                                <h5 style={{ color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '550', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                    True mastery can't be programmed ?<br />
                                    We believe, that you need a clear insight of your activity and offers statistics.
                                </h5>
                            </div>
                        </div>

                        {/* Illustration : Middle Framer */}
                        <div className="feature6-bento" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', boxSizing: 'border-box' }}>
                            {/* Top Left */}
                            <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 1', gap: '46px', padding: '30px 32px', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', border: 'var(--card-border)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', background: 'var(--dashboard-home-card-bg)', boxSizing: 'border-box' }}>
                                {/* SVG Illustration */}
                                <div style={{
                                    transform: 'unset', width: '140%', maxWidth: '417px', boxSizing: 'border-box', display: ' block'
                                }}>

                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 419 221">

                                        <path stroke="#A485FF" d="M73.5 1h276v28H73.5z" />
                                        <path fill="#A485FF" d="M73.5 1h276v28H73.5z" />
                                        <path fill="#6A3DEC" fillOpacity="0.15" stroke="#A485FF" d="M85 6h16v8H85zM105 6h16v8H105zM125 6h16v8H125zM145 6h16v8H145zM245 6h16v8H245zM265 6h16v8H265zM285 6h16v8H285zM305 6h16v8H305z" />
                                        <path fill="#6A3DEC" fillOpacity="0.15" stroke="#A485FF" d="M85 16h16v8H85zM145 16h16v8H145zM245 16h16v8H245zM305 16h16v8H305z" />
                                        <text x="211" y="15" fontFamily="monospace" fontSize="12" fill="#261D49" fontWeight="bold" textAnchor="middle">404JOB</text>

                                        <path stroke="#A485FF" d="M73.5 32h276v18H73.5z" />
                                        <path fill="#A485FF" d="M85 35h56v12H85z" />
                                        <text x="113" y="41" fontFamily="monospace" fontSize="6" fill="#261D49" fontWeight="bold" textAnchor="middle">OVERVIEW</text>
                                        <path fill="#6A3DEC" fillOpacity="0.15" stroke="#A485FF" d="M155 35h48v12H155z" />
                                        <text x="179" y="41" fontFamily="monospace" fontSize="6" fill="#A485FF" fontWeight="bold" textAnchor="middle">OFFERS</text>
                                        <path fill="#6A3DEC" fillOpacity="0.15" stroke="#A485FF" d="M217 35h42v12H217z" />
                                        <text x="238" y="41" fontFamily="monospace" fontSize="6" fill="#A485FF" fontWeight="bold" textAnchor="middle">SOURCES</text>
                                        <path fill="#6A3DEC" fillOpacity="0.15" stroke="#A485FF" d="M279 35h42v12H279z" />
                                        <text x="300" y="41" fontFamily="monospace" fontSize="6" fill="#A485FF" fontWeight="bold" textAnchor="middle">AI</text>

                                        <path stroke="#A485FF" d="M20 55h185v75H20z" />
                                        <text x="112" y="65" fontFamily="monospace" fontSize="7" fill="#A485FF" fontWeight="bold" textAnchor="middle">OFFER SOURCES</text>

                                        <path fill="#A485FF" stroke="#A485FF" d="M100 92 L100 67 A25 25 0 0 1 100 117 Z" />
                                        <path fill="#6A3DEC" stroke="#A485FF" d="M100 92 L100 117 A25 25 0 0 1 76.2 84.3 Z" />
                                        <path fill="#261D49" stroke="#A485FF" d="M100 92 L76.2 84.3 A25 25 0 0 1 100 67 Z" />

                                        <rect x="135" y="76" width="7" height="7" fill="#A485FF" />
                                        <text x="146" y="82" fontFamily="monospace" fontSize="6" fill="#A485FF">WeLoveDevs  52%</text>
                                        <rect x="135" y="88" width="7" height="7" fill="#6A3DEC" />
                                        <text x="146" y="94" fontFamily="monospace" fontSize="6" fill="#6A3DEC">Others  28%</text>
                                        <rect x="135" y="100" width="7" height="7" fill="#261D49" />
                                        <text x="146" y="106" fontFamily="monospace" fontSize="6" fill="#261D49">Scraped      20%</text>


                                        <path stroke="#A485FF" d="M215 55h184v75H215z" />

                                        <path fill="#6A3DEC" fillOpacity="0.15" stroke="#A485FF" d="M230 62h16v8h-16zM270 62h16v8h-16zM310 62h16v8h-16zM350 62h16v8h-16z" />

                                        <rect x="238" y="83" width="22" height="35" fill="#A485FF" />
                                        <rect x="276" y="90" width="22" height="28" fill="#A485FF" />
                                        <rect x="314" y="96" width="22" height="22" fill="#A485FF" />
                                        <rect x="352" y="88" width="22" height="30" fill="#A485FF" />

                                        <polyline points="249,80 287,87 325,93 363,85" stroke="#261D49" strokeWidth="1.5" fill="none" />

                                        <circle cx="249" cy="80" r="2.5" fill="#261D49" />
                                        <circle cx="287" cy="87" r="2.5" fill="#261D49" />
                                        <circle cx="325" cy="93" r="2.5" fill="#261D49" />
                                        <circle cx="363" cy="85" r="2.5" fill="#261D49" />

                                        <text x="249" y="124" fontFamily="monospace" fontSize="6" fill="#A485FF" textAnchor="middle">Perm.</text>
                                        <text x="287" y="124" fontFamily="monospace" fontSize="6" fill="#A485FF" textAnchor="middle">Fixed</text>
                                        <text x="325" y="124" fontFamily="monospace" fontSize="6" fill="#A485FF" textAnchor="middle">Intern</text>
                                        <text x="363" y="124" fontFamily="monospace" fontSize="6" fill="#A485FF" textAnchor="middle">Temp.</text>


                                        <path stroke="#A485FF" d="M20 135h185v80H20z" />
                                        <text x="112" y="145" fontFamily="monospace" fontSize="7" fill="#A485FF" fontWeight="bold" textAnchor="middle">INGESTION STATUS</text>

                                        <text x="30" y="160" fontFamily="monospace" fontSize="6" fill="#A485FF">WeLoveDevs</text>
                                        <rect x="110" y="154" width="85" height="11" stroke="#A485FF" fill="none" />
                                        <rect x="110" y="154" width="85" height="11" fill="#A485FF" />
                                        <text x="152" y="160" fontFamily="monospace" fontSize="5" fill="#261D49" textAnchor="middle">CONNECTED</text>

                                        <text x="30" y="180" fontFamily="monospace" fontSize="6" fill="#A485FF">Normalized</text>
                                        <rect x="110" y="174" width="85" height="11" stroke="#A485FF" fill="none" />
                                        <rect x="110" y="174" width="75" height="11" fill="#A485FF" />
                                        <text x="147" y="180" fontFamily="monospace" fontSize="5" fill="#261D49" textAnchor="middle">88%</text>

                                        <text x="30" y="200" fontFamily="monospace" fontSize="6" fill="#A485FF">Rate Limit</text>
                                        <rect x="110" y="194" width="85" height="11" stroke="#A485FF" fill="none" />
                                        <rect x="110" y="194" width="36" height="11" fill="#A485FF" />
                                        <text x="128" y="200" fontFamily="monospace" fontSize="5" fill="#261D49" textAnchor="middle">1 req/s</text>


                                        <path stroke="#A485FF" d="M215 135h184v80H215z" />
                                        <text x="307" y="145" fontFamily="monospace" fontSize="7" fill="#A485FF" fontWeight="bold" textAnchor="middle">KEY METRICS</text>

                                        <text x="270" y="168" fontFamily="monospace" fontSize="14" fill="#A485FF" fontWeight="bold" textAnchor="middle">13,145</text>
                                        <text x="270" y="180" fontFamily="monospace" fontSize="6" fill="#6A3DEC" textAnchor="middle">TOTAL OFFERS</text>
                                        <text x="345" y="168" fontFamily="monospace" fontSize="14" fill="#A485FF" fontWeight="bold" textAnchor="middle">67</text>
                                        <text x="345" y="180" fontFamily="monospace" fontSize="6" fill="#6A3DEC" textAnchor="middle">NEW TODAY</text>

                                        <text x="270" y="200" fontFamily="monospace" fontSize="8" fill="#261D49" fontWeight="bold" textAnchor="middle">AI RECOMMENDATIONS</text>
                                        <text x="270" y="210" fontFamily="monospace" fontSize="6" fill="#A485FF" textAnchor="middle">Active · &lsaquo;5s</text>

                                        <text x="345" y="200" fontFamily="monospace" fontSize="8" fill="#261D49" fontWeight="bold" textAnchor="middle">3 SOURCES</text>
                                        <text x="345" y="210" fontFamily="monospace" fontSize="6" fill="#A485FF" textAnchor="middle">All Connected</text>
                                    </svg>
                                </div>
                                {/* Texts + Icon */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 'auto', justifyContent: 'center', maxWidth: '584px', boxSizing: 'border-box' }}>
                                    {/* Texts */}
                                    <div style={{ textAlign: 'left', fontSize: '20px', marginBottom: '24px', boxSizing: 'border-box', display: 'block' }}>
                                        {/* Title */}
                                        <h2 style={{ display: 'inline', color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                            Clean and Simple. &nbsp;
                                        </h2>
                                        {/* Description */}
                                        <h5 style={{ display: 'inline', color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '500', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                            magna veniam ullamco quis in labore nisi tempor veniam irure in officia

                                        </h5>

                                    </div>

                                    {/* Tag */}
                                    <div style={{
                                        display: 'inline-flex', gap: '8px', alignItems: 'center', height: '28px', padding: '0 6px', fontSize: '14px', fontWeight: '550', color: 'var(--text)', letterSpacing: '.2px', whiteSpace: 'nowrap', background: 'var(--dashboard-home-bg)', borderRadius: '6px', boxSizing: 'border-box',
                                    }}>
                                        Simple

                                    </div>

                                </div>

                            </div>

                            {/* Top Right */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '46px', padding: '30px 32px', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', border: 'var(--card-border)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', background: 'var(--dashboard-home-card-bg)', boxSizing: 'border-box' }}>
                                {/* SVG Illustration */}
                                <div style={{ display: 'block', width: '140%', maxWidth: 'none', alignSelf: 'flex-start', maskImage: 'radial-gradient(circle at -80% 50%, white 50%, transparent 100%)' }}>

                                    <svg xmlns="http://www.w3.org/2000/svg" width="1246" height="230" fill="none">
                                        <path fill="#63ff8d" d="M71.041 51.432h16.228V67.66H71.041z" opacity="0.3"></path><path fill="#63ff8d" d="M798.053 51.432h16.228V67.66h-16.228zM434.547 51.432h16.228V67.66h-16.228z" opacity="0.34"></path><path fill="#63ff8d" d="M1161.56 51.432h16.228V67.66h-16.228z" opacity="0.21"></path><path fill="#63ff8d" d="M252.795 51.432h16.228V67.66h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M979.805 51.432h16.228V67.66h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M616.299 51.432h16.228V67.66h-16.228z" opacity="0.99"></path><path fill="#63ff8d" d="M161.918 51.432h16.228V67.66h-16.228z"></path><path fill="#63ff8d" d="M888.928 51.432h16.228V67.66h-16.228z" opacity="0.94"></path><path fill="#63ff8d" d="M525.424 51.432h16.228V67.66h-16.228z" opacity="0.91"></path><path fill="#63ff8d" d="M343.672 51.432H359.9V67.66h-16.228z"></path><path fill="#63ff8d" d="M1070.68 51.432h16.228V67.66h-16.228z" opacity="0.4"></path><path fill="#63ff8d" d="M707.176 51.432h16.228V67.66h-16.228z" opacity="0.28"></path><path fill="#63ff8d" d="M116.48 51.432h16.228V67.66H116.48z" opacity="0.7"></path><path fill="#63ff8d" d="M843.49 51.432h16.228V67.66H843.49z" opacity="0.27"></path><path fill="#63ff8d" d="M479.984 51.432h16.228V67.66h-16.228z" opacity="0.16"></path><path fill="#63ff8d" d="M1207 51.432h16.228V67.66H1207z" opacity="0.66"></path><path fill="#63ff8d" d="M298.232 51.432h16.228V67.66h-16.228z" opacity="0.64"></path><path fill="#63ff8d" d="M1025.24 51.432h16.228V67.66h-16.228z" opacity="0.55"></path><path fill="#63ff8d" d="M661.738 51.432h16.228V67.66h-16.228z" opacity="0.4"></path><path fill="#63ff8d" d="M207.355 51.432h16.228V67.66h-16.228zM934.367 51.432h16.228V67.66h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M570.861 51.432h16.228V67.66h-16.228z" opacity="0.9"></path><path fill="#63ff8d" d="M389.109 51.432h16.228V67.66h-16.228z" opacity="0.42"></path><path fill="#63ff8d" d="M1116.12 51.432h16.228V67.66h-16.228z" opacity="0.34"></path><path fill="#63ff8d" d="M752.613 51.432h16.228V67.66h-16.228z" opacity="0.46"></path><path fill="#63ff8d" d="M71.041 96.871h16.228v16.228H71.041z" opacity="0.21"></path><path fill="#63ff8d" d="M798.053 96.871h16.228v16.228h-16.228z" opacity="0.6"></path><path fill="#63ff8d" d="M434.547 96.871h16.228v16.228h-16.228z" opacity="0.58"></path><path fill="#63ff8d" d="M1161.56 96.871h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M252.795 96.871h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M979.805 96.871h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M616.299 96.871h16.228v16.228h-16.228z" opacity="0.52"></path><path fill="#63ff8d" d="M161.918 96.871h16.228v16.228h-16.228z" opacity="0.47"></path><path fill="#63ff8d" d="M888.928 96.871h16.228v16.228h-16.228z" opacity="0.43"></path><path fill="#63ff8d" d="M525.424 96.871h16.228v16.228h-16.228z" opacity="0.78"></path><path fill="#63ff8d" d="M343.672 96.871H359.9v16.228h-16.228z" opacity="0.37"></path><path fill="#63ff8d" d="M1070.68 96.871h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M707.176 96.871h16.228v16.228h-16.228z" opacity="0.67"></path><path fill="#63ff8d" d="M116.48 96.871h16.228v16.228H116.48z"></path><path fill="#63ff8d" d="M843.49 96.871h16.228v16.228H843.49z" opacity="0.67"></path><path fill="#63ff8d" d="M479.984 96.871h16.228v16.228h-16.228z" opacity="0.58"></path><path fill="#63ff8d" d="M1207 96.871h16.228v16.228H1207z" opacity="0.49"></path><path fill="#63ff8d" d="M298.232 96.871h16.228v16.228h-16.228z" opacity="0.67"></path><path fill="#63ff8d" d="M1025.24 96.871h16.228v16.228h-16.228z" opacity="0.94"></path><path fill="#63ff8d" d="M661.738 96.871h16.228v16.228h-16.228z" opacity="0.45"></path><path fill="#63ff8d" d="M207.355 96.871h16.228v16.228h-16.228z" opacity="0.68"></path><path fill="#63ff8d" d="M934.367 96.871h16.228v16.228h-16.228z" opacity="0.15"></path><path fill="#63ff8d" d="M570.861 96.871h16.228v16.228h-16.228z" opacity="0.52"></path><path fill="#63ff8d" d="M389.109 96.871h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1116.12 96.871h16.228v16.228h-16.228z" opacity="0.63"></path><path fill="#63ff8d" d="M752.613 96.871h16.228v16.228h-16.228z" opacity="0.16"></path><path fill="#63ff8d" d="M71.041 165.027h16.228v16.228H71.041z" opacity="0.15"></path><path fill="#63ff8d" d="M798.053 165.027h16.228v16.228h-16.228z" opacity="0.47"></path><path fill="#63ff8d" d="M434.547 165.027h16.228v16.228h-16.228z" opacity="0.27"></path><path fill="#63ff8d" d="M1161.56 165.027h16.228v16.228h-16.228z" opacity="0.62"></path><path fill="#63ff8d" d="M252.795 165.027h16.228v16.228h-16.228z" opacity="0.34"></path><path fill="#63ff8d" d="M979.805 165.027h16.228v16.228h-16.228z" opacity="0.71"></path><path fill="#63ff8d" d="M616.299 165.027h16.228v16.228h-16.228z" opacity="0.57"></path><path fill="#63ff8d" d="M161.918 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M888.928 165.027h16.228v16.228h-16.228z" opacity="0.74"></path><path fill="#63ff8d" d="M525.424 165.027h16.228v16.228h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M341.861 165.027h16.228v16.228h-16.228z" opacity="0.75"></path><path fill="#63ff8d" d="M1070.68 165.027h16.228v16.228h-16.228z" opacity="0.86"></path><path fill="#63ff8d" d="M707.176 165.027h16.228v16.228h-16.228z" opacity="0.27"></path><path fill="#63ff8d" d="M116.48 165.027h16.228v16.228H116.48z"></path><path fill="#63ff8d" d="M843.49 165.027h16.228v16.228H843.49z" opacity="0.76"></path><path fill="#63ff8d" d="M479.984 165.027h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M1207 165.027h16.228v16.228H1207z" opacity="0.97"></path><path fill="#63ff8d" d="M298.232 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1025.24 165.027h16.228v16.228h-16.228z" opacity="0.53"></path><path fill="#63ff8d" d="M661.738 165.027h16.228v16.228h-16.228z" opacity="0.99"></path><path fill="#63ff8d" d="M207.355 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M934.367 165.027h16.228v16.228h-16.228z" opacity="0.19"></path><path fill="#63ff8d" d="M570.861 165.027h16.228v16.228h-16.228z" opacity="0.16"></path><path fill="#63ff8d" d="M389.109 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1116.12 165.027h16.228v16.228h-16.228z" opacity="0.9"></path><path fill="#63ff8d" d="M752.613 165.027h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M71.041 74.151h16.228v16.228H71.041z" opacity="0.27"></path><path fill="#63ff8d" d="M798.053 74.151h16.228v16.228h-16.228z" opacity="0.73"></path><path fill="#63ff8d" d="M434.547 74.151h16.228v16.228h-16.228z" opacity="0.59"></path><path fill="#63ff8d" d="M1161.56 74.151h16.228v16.228h-16.228z" opacity="0.36"></path><path fill="#63ff8d" d="M252.795 74.151h16.228v16.228h-16.228z" opacity="0.15"></path><path fill="#63ff8d" d="M979.805 74.151h16.228v16.228h-16.228z" opacity="0.28"></path><path fill="#63ff8d" d="M616.299 74.151h16.228v16.228h-16.228z" opacity="0.23"></path><path fill="#63ff8d" d="M161.918 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M888.928 74.151h16.228v16.228h-16.228z" opacity="0.76"></path><path fill="#63ff8d" d="M525.424 74.151h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M343.672 74.151H359.9v16.228h-16.228z"></path><path fill="#63ff8d" d="M1070.68 74.151h16.228v16.228h-16.228z" opacity="0.24"></path><path fill="#63ff8d" d="M707.176 74.151h16.228v16.228h-16.228z" opacity="0.63"></path><path fill="#63ff8d" d="M116.48 74.151h16.228v16.228H116.48z"></path><path fill="#63ff8d" d="M843.49 74.151h16.228v16.228H843.49z" opacity="0.27"></path><path fill="#63ff8d" d="M479.984 74.151h16.228v16.228h-16.228z" opacity="0.46"></path><path fill="#63ff8d" d="M1207 74.151h16.228v16.228H1207z" opacity="0.53"></path><path fill="#63ff8d" d="M298.232 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1025.24 74.151h16.228v16.228h-16.228z" opacity="0.67"></path><path fill="#63ff8d" d="M661.738 74.151h16.228v16.228h-16.228z" opacity="0.73"></path><path fill="#63ff8d" d="M207.355 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M934.367 74.151h16.228v16.228h-16.228z" opacity="0.24"></path><path fill="#63ff8d" d="M570.861 74.151h16.228v16.228h-16.228z" opacity="0.17"></path><path fill="#63ff8d" d="M389.109 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1116.12 74.151h16.228v16.228h-16.228z" opacity="0.76"></path><path fill="#63ff8d" d="M752.613 74.151h16.228v16.228h-16.228z" opacity="0.85"></path><path fill="#63ff8d" d="M71.041 142.309h16.228v16.228H71.041z" opacity="0.38"></path><path fill="#63ff8d" d="M798.053 142.309h16.228v16.228h-16.228z" opacity="0.74"></path><path fill="#63ff8d" d="M434.547 142.309h16.228v16.228h-16.228z" opacity="0.25"></path><path fill="#63ff8d" d="M1161.56 142.309h16.228v16.228h-16.228z" opacity="0.99"></path><path fill="#63ff8d" d="M252.795 142.309h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M979.805 142.309h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M616.299 142.309h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M161.918 142.309h16.228v16.228h-16.228z" opacity="0.4"></path>
                                        <path fill="#63ff8d" d="M888.928 142.309h16.228v16.228h-16.228z" opacity="0.98"></path><path fill="#63ff8d" d="M525.424 142.309h16.228v16.228h-16.228z" opacity="0.52"></path><path fill="#63ff8d" d="M343.672 142.309H359.9v16.228h-16.228z" opacity="0.42"></path><path fill="#63ff8d" d="M1070.68 142.309h16.228v16.228h-16.228z" opacity="0.9"></path><path fill="#63ff8d" d="M707.176 142.309h16.228v16.228h-16.228z" opacity="0.73"></path><path fill="#63ff8d" d="M116.48 142.309h16.228v16.228H116.48z"></path><path fill="#63ff8d" d="M843.49 142.309h16.228v16.228H843.49z" opacity="0.2"></path><path fill="#63ff8d" d="M479.984 142.309h16.228v16.228h-16.228z" opacity="0.21"></path><path fill="#63ff8d" d="M1207 142.309h16.228v16.228H1207z" opacity="0.64"></path><path fill="#63ff8d" d="M298.232 142.309h16.228v16.228h-16.228z" opacity="0.56"></path><path fill="#63ff8d" d="M1025.24 142.309h16.228v16.228h-16.228z" opacity="0.55"></path><path fill="#63ff8d" d="M661.738 142.309h16.228v16.228h-16.228z" opacity="0.29"></path><path fill="#63ff8d" d="M207.355 142.309h16.228v16.228h-16.228z" opacity="0.81"></path><path fill="#63ff8d" d="M934.367 142.309h16.228v16.228h-16.228z" opacity="0.45"></path>
                                        <path fill="#63ff8d" d="M570.861 142.309h16.228v16.228h-16.228z" opacity="0.41"></path><path fill="#63ff8d" d="M389.109 142.309h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1116.12 142.309h16.228v16.228h-16.228z" opacity="0.98"></path><path fill="#63ff8d" d="M752.613 142.309h16.228v16.228h-16.228z" opacity="0.65"></path><path fill="#63ff8d" d="M71.041 119.589h16.228v16.228H71.041z" opacity="0.28"></path><path fill="#63ff8d" d="M798.053 119.589h16.228v16.228h-16.228z" opacity="0.58"></path><path fill="#63ff8d" d="M434.547 119.589h16.228v16.228h-16.228z" opacity="0.32"></path><path fill="#63ff8d" d="M1161.56 119.589h16.228v16.228h-16.228z" opacity="0.26"></path><path fill="#63ff8d" d="M252.795 119.589h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M979.805 119.589h16.228v16.228h-16.228z" opacity="0.15"></path><path fill="#63ff8d" d="M616.299 119.589h16.228v16.228h-16.228z" opacity="0.84"></path><path fill="#63ff8d" d="M161.918 119.589h16.228v16.228h-16.228z" opacity="0.44"></path><path fill="#63ff8d" d="M888.928 119.589h16.228v16.228h-16.228z" opacity="0.71"></path><path fill="#63ff8d" d="M525.424 119.589h16.228v16.228h-16.228z" opacity="0.28"></path><path fill="#63ff8d" d="M343.672 119.589H359.9v16.228h-16.228z" opacity="0.32"></path><path fill="#63ff8d" d="M1070.68 119.589h16.228v16.228h-16.228z" opacity="0.23"></path><path fill="#63ff8d" d="M707.176 119.589h16.228v16.228h-16.228z" opacity="0.97"></path><path fill="#63ff8d" d="M116.48 119.589h16.228v16.228H116.48z" opacity="0.86"></path><path fill="#63ff8d" d="M843.49 119.589h16.228v16.228H843.49z" opacity="0.9"></path><path fill="#63ff8d" d="M479.984 119.589h16.228v16.228h-16.228z" opacity="0.51"></path><path fill="#63ff8d" d="M1207 119.589h16.228v16.228H1207z" opacity="0.57"></path><path fill="#63ff8d" d="M298.232 119.589h16.228v16.228h-16.228z" opacity="0.27"></path><path fill="#63ff8d" d="M1025.24 119.589h16.228v16.228h-16.228z" opacity="0.41"></path><path fill="#63ff8d" d="M661.738 119.589h16.228v16.228h-16.228z" opacity="0.18"></path><path fill="#63ff8d" d="M207.355 119.589h16.228v16.228h-16.228z" opacity="0.42"></path><path fill="#63ff8d" d="M934.367 119.589h16.228v16.228h-16.228z" opacity="0.95"></path><path fill="#63ff8d" d="M570.861 119.589h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M389.109 119.589h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1116.12 119.589h16.228v16.228h-16.228z" opacity="0.55"></path><path fill="#63ff8d" d="M752.613 119.589h16.228v16.228h-16.228z" opacity="0.41"></path><path fill="#63ff8d" d="M71.041 187.747h16.228v16.228H71.041z" opacity="0.5"></path><path fill="#63ff8d" d="M798.053 187.747h16.228v16.228h-16.228z" opacity="0.33"></path><path fill="#63ff8d" d="M434.547 187.747h16.228v16.228h-16.228z" opacity="0.57"></path><path fill="#63ff8d" d="M1161.56 187.747h16.228v16.228h-16.228z" opacity="0.36"></path><path fill="#63ff8d" d="M252.795 187.747h16.228v16.228h-16.228z" opacity="0.5"></path><path fill="#63ff8d" d="M979.805 187.747h16.228v16.228h-16.228z" opacity="0.56"></path><path fill="#63ff8d" d="M616.299 187.747h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M161.918 187.747h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M888.928 187.747h16.228v16.228h-16.228z" opacity="0.39"></path><path fill="#63ff8d" d="M525.424 187.747h16.228v16.228h-16.228z" opacity="0.85"></path><path fill="#63ff8d" d="M343.672 187.747H359.9v16.228h-16.228z"></path><path fill="#63ff8d" d="M1070.68 187.747h16.228v16.228h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M707.176 187.747h16.228v16.228h-16.228z" opacity="0.17"></path><path fill="#63ff8d" d="M116.48 187.747h16.228v16.228H116.48z" opacity="0.74"></path><path fill="#63ff8d" d="M843.49 187.747h16.228v16.228H843.49z" opacity="0.69"></path><path fill="#63ff8d" d="M479.984 187.747h16.228v16.228h-16.228z" opacity="0.54"></path><path fill="#63ff8d" d="M1207 187.747h16.228v16.228H1207z" opacity="0.32"></path><path fill="#63ff8d" d="M298.232 187.747h16.228v16.228h-16.228z" opacity="0.77"></path><path fill="#63ff8d" d="M1025.24 187.747h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M661.738 187.747h16.228v16.228h-16.228z" opacity="0.15"></path><path fill="#63ff8d" d="M207.355 187.747h16.228v16.228h-16.228z" opacity="0.58"></path><path fill="#63ff8d" d="M934.367 187.747h16.228v16.228h-16.228z" opacity="0.25"></path><path fill="#63ff8d" d="M570.861 187.747h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M389.109 187.747h16.228v16.228h-16.228z" opacity="0.62"></path><path fill="#63ff8d" d="M1116.12 187.747h16.228v16.228h-16.228z" opacity="0.64"></path><path fill="#63ff8d" d="M752.613 187.747h16.228v16.228h-16.228z" opacity="0.78"></path><path fill="#63ff8d" d="M93.762 51.432h16.228V67.66H93.762z" opacity="0.33"></path><path fill="#63ff8d" d="M820.771 51.432h16.228V67.66h-16.228z" opacity="0.36"></path><path fill="#63ff8d" d="M457.266 51.432h16.228V67.66h-16.228z" opacity="0.28"></path><path fill="#63ff8d" d="M1184.28 51.432h16.228V67.66h-16.228z" opacity="0.78"></path><path fill="#63ff8d" d="M275.514 51.432h16.228V67.66h-16.228z" opacity="0.15"></path><path fill="#63ff8d" d="M1002.52 51.432h16.228V67.66h-16.228z" opacity="0.83"></path><path fill="#63ff8d" d="M639.02 51.432h16.228V67.66H639.02z" opacity="0.63"></path><path fill="#63ff8d" d="M184.639 51.432h16.228V67.66h-16.228z"></path><path fill="#63ff8d" d="M911.646 51.432h16.228V67.66h-16.228z" opacity="0.58"></path><path fill="#63ff8d" d="M548.143 51.432h16.228V67.66h-16.228z" opacity="0.88"></path><path fill="#63ff8d" d="M366.391 51.432h16.228V67.66h-16.228z" opacity="0.83"></path><path fill="#63ff8d" d="M1093.4 51.432h16.228V67.66H1093.4z" opacity="0.85"></path><path fill="#63ff8d" d="M729.895 51.432h16.228V67.66h-16.228z" opacity="0.7"></path><path fill="#63ff8d" d="M139.199 51.432h16.228V67.66h-16.228z"></path><path fill="#63ff8d" d="M866.209 51.432h16.228V67.66h-16.228z" opacity="0.63"></path><path fill="#63ff8d" d="M502.705 51.432h16.228V67.66h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M1229.71 51.432h16.228V67.66h-16.228z" opacity="0.34"></path><path fill="#63ff8d" d="M320.951 51.432h16.228V67.66h-16.228z"></path><path fill="#63ff8d" d="M1047.96 51.432h16.228V67.66h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M684.457 51.432h16.228V67.66h-16.228z" opacity="0.73"></path><path fill="#63ff8d" d="M230.074 51.432h16.228V67.66h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M957.086 51.432h16.228V67.66h-16.228z" opacity="0.9"></path><path fill="#63ff8d" d="M593.58 51.432h16.228V67.66H593.58z" opacity="0.58"></path><path fill="#63ff8d" d="M411.828 51.432h16.228V67.66h-16.228z" opacity="0.25"></path><path fill="#63ff8d" d="M1138.84 51.432h16.228V67.66h-16.228z" opacity="0.6"></path><path fill="#63ff8d" d="M775.334 51.432h16.228V67.66h-16.228z" opacity="0.83"></path><path fill="#63ff8d" d="M93.762 96.871h16.228v16.228H93.762z"></path><path fill="#63ff8d" d="M820.771 96.871h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M457.266 96.871h16.228v16.228h-16.228z" opacity="0.35"></path><path fill="#63ff8d" d="M1184.28 96.871h16.228v16.228h-16.228z" opacity="0.96"></path><path fill="#63ff8d" d="M275.514 96.871h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1002.52 96.871h16.228v16.228h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M639.02 96.871h16.228v16.228H639.02z" opacity="0.95"></path><path fill="#63ff8d" d="M184.639 96.871h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M911.646 96.871h16.228v16.228h-16.228z" opacity="0.88"></path><path fill="#63ff8d" d="M548.143 96.871h16.228v16.228h-16.228z" opacity="0.42"></path><path fill="#63ff8d" d="M366.391 96.871h16.228v16.228h-16.228z" opacity="0.83"></path><path fill="#63ff8d" d="M1093.4 96.871h16.228v16.228H1093.4z" opacity="0.15"></path><path fill="#63ff8d" d="M729.895 96.871h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M139.199 96.871h16.228v16.228h-16.228z" opacity="0.38"></path><path fill="#63ff8d" d="M866.209 96.871h16.228v16.228h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M502.705 96.871h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M1229.71 96.871h16.228v16.228h-16.228z" opacity="0.94"></path><path fill="#63ff8d" d="M320.951 96.871h16.228v16.228h-16.228z" opacity="0.19"></path><path fill="#63ff8d" d="M1047.96 96.871h16.228v16.228h-16.228z" opacity="0.4"></path><path fill="#63ff8d" d="M684.457 96.871h16.228v16.228h-16.228z" opacity="0.52"></path><path fill="#63ff8d" d="M230.074 96.871h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M957.086 96.871h16.228v16.228h-16.228z" opacity="0.48"></path><path fill="#63ff8d" d="M593.58 96.871h16.228v16.228H593.58z" opacity="0.47"></path><path fill="#63ff8d" d="M411.828 96.871h16.228v16.228h-16.228z" opacity="0.89"></path><path fill="#63ff8d" d="M1138.84 96.871h16.228v16.228h-16.228z" opacity="0.43"></path><path fill="#63ff8d" d="M775.334 96.871h16.228v16.228h-16.228z" opacity="0.88"></path><path fill="#63ff8d" d="M93.762 165.027h16.228v16.228H93.762z" opacity="0.47"></path><path fill="#63ff8d" d="M820.771 165.027h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M457.266 165.027h16.228v16.228h-16.228z" opacity="0.68"></path><path fill="#63ff8d" d="M1184.28 165.027h16.228v16.228h-16.228z" opacity="0.64"></path><path fill="#63ff8d" d="M275.514 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1002.52 165.027h16.228v16.228h-16.228z" opacity="0.54"></path><path fill="#63ff8d" d="M639.02 165.027h16.228v16.228H639.02z" opacity="0.88"></path><path fill="#63ff8d" d="M184.639 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M911.646 165.027h16.228v16.228h-16.228z" opacity="0.87"></path><path fill="#63ff8d" d="M548.143 165.027h16.228v16.228h-16.228z" opacity="0.78"></path><path fill="#63ff8d" d="M366.391 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1093.4 165.027h16.228v16.228H1093.4z" opacity="0.98"></path><path fill="#63ff8d" d="M729.895 165.027h16.228v16.228h-16.228z" opacity="0.16"></path><path fill="#63ff8d" d="M139.199 165.027h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M866.209 165.027h16.228v16.228h-16.228z" opacity="0.25"></path><path fill="#63ff8d" d="M502.705 165.027h16.228v16.228h-16.228z" opacity="0.77"></path><path fill="#63ff8d" d="M1229.71 165.027h16.228v16.228h-16.228z" opacity="0.45"></path><path fill="#63ff8d" d="M319.141 165.027h16.228v16.228h-16.228z" opacity="0.85"></path><path fill="#63ff8d" d="M1047.96 165.027h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M684.457 165.027h16.228v16.228h-16.228z" opacity="0.55"></path><path fill="#63ff8d" d="M230.074 165.027h16.228v16.228h-16.228z" opacity="0.48"></path><path fill="#63ff8d" d="M957.086 165.027h16.228v16.228h-16.228z" opacity="0.88"></path><path fill="#63ff8d" d="M593.58 165.027h16.228v16.228H593.58z" opacity="0.72"></path><path fill="#63ff8d" d="M411.828 165.027h16.228v16.228h-16.228z" opacity="0.41"></path><path fill="#63ff8d" d="M1138.84 165.027h16.228v16.228h-16.228zM775.334 165.027h16.228v16.228h-16.228z" opacity="0.46"></path><path fill="#63ff8d" d="M93.762 74.151h16.228v16.228H93.762z" opacity="0.73"></path><path fill="#63ff8d" d="M820.771 74.151h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M457.266 74.151h16.228v16.228h-16.228z" opacity="0.24"></path><path fill="#63ff8d" d="M1184.28 74.151h16.228v16.228h-16.228z" opacity="0.92"></path><path fill="#63ff8d" d="M275.514 74.151h16.228v16.228h-16.228z" opacity="0.76"></path><path fill="#63ff8d" d="M1002.52 74.151h16.228v16.228h-16.228z" opacity="0.94"></path><path fill="#63ff8d" d="M639.02 74.151h16.228v16.228H639.02z" opacity="0.48"></path><path fill="#63ff8d" d="M184.639 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M911.646 74.151h16.228v16.228h-16.228z" opacity="0.29"></path><path fill="#63ff8d" d="M548.143 74.151h16.228v16.228h-16.228z" opacity="0.3"></path><path fill="#63ff8d" d="M366.391 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1093.4 74.151h16.228v16.228H1093.4z" opacity="0.93"></path><path fill="#63ff8d" d="M729.895 74.151h16.228v16.228h-16.228z" opacity="0.48"></path><path fill="#63ff8d" d="M139.199 74.151h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M866.209 74.151h16.228v16.228h-16.228z" opacity="0.73"></path><path fill="#63ff8d" d="M502.705 74.151h16.228v16.228h-16.228z" opacity="0.43"></path><path fill="#63ff8d" d="M1229.71 74.151h16.228v16.228h-16.228z" opacity="0.76"></path><path fill="#63ff8d" d="M320.951 74.151h16.228v16.228h-16.228z" opacity="0.77"></path><path fill="#63ff8d" d="M1047.96 74.151h16.228v16.228h-16.228z" opacity="0.83"></path><path fill="#63ff8d" d="M684.457 74.151h16.228v16.228h-16.228z" opacity="0.71"></path><path fill="#63ff8d" d="M230.074 74.151h16.228v16.228h-16.228zM957.086 74.151h16.228v16.228h-16.228z" opacity="0.38"></path><path fill="#63ff8d" d="M593.58 74.151h16.228v16.228H593.58z" opacity="0.74"></path><path fill="#63ff8d" d="M411.828 74.151h16.228v16.228h-16.228z" opacity="0.43"></path><path fill="#63ff8d" d="M1138.84 74.151h16.228v16.228h-16.228z" opacity="0.48"></path><path fill="#63ff8d" d="M775.334 74.151h16.228v16.228h-16.228z" opacity="0.91"></path><path fill="#63ff8d" d="M93.762 142.309h16.228v16.228H93.762z"></path><path fill="#63ff8d" d="M820.771 142.309h16.228v16.228h-16.228z" opacity="0.43"></path><path fill="#63ff8d" d="M457.266 142.309h16.228v16.228h-16.228z" opacity="0.22"></path><path fill="#63ff8d" d="M1184.28 142.309h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M275.514 142.309h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1002.52 142.309h16.228v16.228h-16.228z" opacity="0.25"></path><path fill="#63ff8d" d="M639.02 142.309h16.228v16.228H639.02z" opacity="0.49"></path><path fill="#63ff8d" d="M184.639 142.309h16.228v16.228h-16.228z" opacity="0.56"></path><path fill="#63ff8d" d="M911.646 142.309h16.228v16.228h-16.228z" opacity="0.43"></path><path fill="#63ff8d" d="M548.143 142.309h16.228v16.228h-16.228z" opacity="0.52"></path><path fill="#63ff8d" d="M366.391 142.309h16.228v16.228h-16.228z" opacity="0.55"></path><path fill="#63ff8d" d="M1093.4 142.309h16.228v16.228H1093.4z" opacity="0.48"></path><path fill="#63ff8d" d="M729.895 142.309h16.228v16.228h-16.228z" opacity="0.94"></path><path fill="#63ff8d" d="M139.199 142.309h16.228v16.228h-16.228z" opacity="0.38"></path><path fill="#63ff8d" d="M866.209 142.309h16.228v16.228h-16.228z" opacity="0.31"></path><path fill="#63ff8d" d="M502.705 142.309h16.228v16.228h-16.228z" opacity="0.34"></path><path fill="#63ff8d" d="M1229.71 142.309h16.228v16.228h-16.228z" opacity="0.64"></path><path fill="#63ff8d" d="M320.951 142.309h16.228v16.228h-16.228z" opacity="0.27"></path><path fill="#63ff8d" d="M1047.96 142.309h16.228v16.228h-16.228z" opacity="0.93"></path><path fill="#63ff8d" d="M684.457 142.309h16.228v16.228h-16.228z" opacity="0.46"></path><path fill="#63ff8d" d="M230.074 142.309h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M957.086 142.309h16.228v16.228h-16.228z" opacity="0.27"></path><path fill="#63ff8d" d="M593.58 142.309h16.228v16.228H593.58z" opacity="0.38"></path><path fill="#63ff8d" d="M411.828 142.309h16.228v16.228h-16.228z" opacity="0.76"></path><path fill="#63ff8d" d="M1138.84 142.309h16.228v16.228h-16.228z" opacity="0.82"></path><path fill="#63ff8d" d="M775.334 142.309h16.228v16.228h-16.228z" opacity="0.22"></path><path fill="#63ff8d" d="M93.762 119.589h16.228v16.228H93.762z"></path><path fill="#63ff8d" d="M820.771 119.589h16.228v16.228h-16.228z" opacity="0.54"></path><path fill="#63ff8d" d="M457.266 119.589h16.228v16.228h-16.228z" opacity="0.26"></path><path fill="#63ff8d" d="M1184.28 119.589h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M275.514 119.589h16.228v16.228h-16.228z" opacity="0.93"></path><path fill="#63ff8d" d="M1002.52 119.589h16.228v16.228h-16.228z" opacity="0.49"></path><path fill="#63ff8d" d="M639.02 119.589h16.228v16.228H639.02z" opacity="0.39"></path><path fill="#63ff8d" d="M184.639 119.589h16.228v16.228h-16.228z" opacity="0.19"></path><path fill="#63ff8d" d="M911.646 119.589h16.228v16.228h-16.228z" opacity="0.91"></path><path fill="#63ff8d" d="M548.143 119.589h16.228v16.228h-16.228z" opacity="0.97"></path><path fill="#63ff8d" d="M366.391 119.589h16.228v16.228h-16.228z" opacity="0.34"></path><path fill="#63ff8d" d="M1093.4 119.589h16.228v16.228H1093.4z" opacity="0.64"></path><path fill="#63ff8d" d="M729.895 119.589h16.228v16.228h-16.228z" opacity="0.15"></path><path fill="#63ff8d" d="M139.199 119.589h16.228v16.228h-16.228z" opacity="0.2"></path><path fill="#63ff8d" d="M866.209 119.589h16.228v16.228h-16.228z" opacity="0.79"></path><path fill="#63ff8d" d="M502.705 119.589h16.228v16.228h-16.228z" opacity="0.36"></path><path fill="#63ff8d" d="M1229.71 119.589h16.228v16.228h-16.228z" opacity="0.76"></path><path fill="#63ff8d" d="M320.951 119.589h16.228v16.228h-16.228z" opacity="0.22"></path><path fill="#63ff8d" d="M1047.96 119.589h16.228v16.228h-16.228z" opacity="0.67"></path><path fill="#63ff8d" d="M684.457 119.589h16.228v16.228h-16.228z" opacity="0.74"></path><path fill="#63ff8d" d="M230.074 119.589h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M957.086 119.589h16.228v16.228h-16.228z" opacity="0.28"></path><path fill="#63ff8d" d="M593.58 119.589h16.228v16.228H593.58z" opacity="0.83"></path><path fill="#63ff8d" d="M411.828 119.589h16.228v16.228h-16.228z" opacity="0.9"></path><path fill="#63ff8d" d="M1138.84 119.589h16.228v16.228h-16.228z" opacity="0.33"></path><path fill="#63ff8d" d="M775.334 119.589h16.228v16.228h-16.228z" opacity="0.54"></path><path fill="#63ff8d" d="M93.762 187.747h16.228v16.228H93.762z" opacity="0.3"></path><path fill="#63ff8d" d="M820.771 187.747h16.228v16.228h-16.228z" opacity="0.85"></path><path fill="#63ff8d" d="M457.266 187.747h16.228v16.228h-16.228z" opacity="0.3"></path><path fill="#63ff8d" d="M1184.28 187.747h16.228v16.228h-16.228z" opacity="0.55"></path><path fill="#63ff8d" d="M275.514 187.747h16.228v16.228h-16.228z" opacity="0.37"></path><path fill="#63ff8d" d="M1002.52 187.747h16.228v16.228h-16.228z" opacity="0.61"></path><path fill="#63ff8d" d="M639.02 187.747h16.228v16.228H639.02z" opacity="0.17"></path><path fill="#63ff8d" d="M184.639 187.747h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M911.646 187.747h16.228v16.228h-16.228z" opacity="0.24"></path><path fill="#63ff8d" d="M548.143 187.747h16.228v16.228h-16.228z" opacity="0.82"></path><path fill="#63ff8d" d="M366.391 187.747h16.228v16.228h-16.228z" opacity="0.95"></path><path fill="#63ff8d" d="M1093.4 187.747h16.228v16.228H1093.4z" opacity="0.29"></path><path fill="#63ff8d" d="M729.895 187.747h16.228v16.228h-16.228z" opacity="0.6"></path><path fill="#63ff8d" d="M139.199 187.747h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M866.209 187.747h16.228v16.228h-16.228z" opacity="0.98"></path><path fill="#63ff8d" d="M502.705 187.747h16.228v16.228h-16.228z" opacity="0.71"></path><path fill="#63ff8d" d="M1229.71 187.747h16.228v16.228h-16.228z" opacity="0.29"></path><path fill="#63ff8d" d="M320.951 187.747h16.228v16.228h-16.228z"></path><path fill="#63ff8d" d="M1047.96 187.747h16.228v16.228h-16.228z" opacity="0.46"></path><path fill="#63ff8d" d="M684.457 187.747h16.228v16.228h-16.228z" opacity="0.52"></path><path fill="#63ff8d" d="M230.074 187.747h16.228v16.228h-16.228z" opacity="0.81"></path><path fill="#63ff8d" d="M957.086 187.747h16.228v16.228h-16.228z" opacity="0.22"></path><path fill="#63ff8d" d="M593.58 187.747h16.228v16.228H593.58z" opacity="0.32"></path><path fill="#63ff8d" d="M411.828 187.747h16.228v16.228h-16.228z" opacity="0.39"></path><path fill="#63ff8d" d="M1138.84 187.747h16.228v16.228h-16.228z" opacity="0.98"></path>
                                        <path fill="#63ff8d" d="M775.334 187.747h16.228v16.228h-16.228z" opacity="0.34"></path><path fill="var(--text)" d=""></path><text x="123" y="20" fontFamily="monospace" fontSize="15" fill="var(--text)" textAnchor="middle" fontWeight="bold">JOB OFFERS</text><text x="23" y="130" fontFamily="monospace" fontSize="15" fill="var(--text)" textAnchor="middle" fontWeight="bold" transform="rotate(-90, 23, 130)">IN INDEX</text><path stroke="#10e221" strokeWidth="1.207" d="M43.814 30.777h988.492v197.94H43.814z"></path>
                                    </svg>
                                </div>

                                {/* Texts + Tag */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 'auto', justifyContent: 'center', maxWidth: '584px', boxSizing: 'border-box' }}>
                                    {/* Texts */}
                                    <div style={{ textAlign: 'left', fontSize: '20px', marginBottom: '24px', boxSizing: 'border-box', display: 'block' }}>
                                        {/* Title */}
                                        <h2 style={{ display: 'inline', color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                            Data Driven. &nbsp;
                                        </h2>
                                        {/* Description */}
                                        <h5 style={{ display: 'inline', color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '500', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                            magna veniam ullamco quis in labore nisi tempor veniam irure in officia

                                        </h5>

                                    </div>

                                    {/* Tag */}
                                    <div style={{
                                        display: 'inline-flex', gap: '8px', alignItems: 'center', height: '28px', padding: '0 6px', fontSize: '14px', fontWeight: '550', color: 'var(--text)', letterSpacing: '.2px', whiteSpace: 'nowrap', background: 'var(--dashboard-home-bg)', borderRadius: '6px', boxSizing: 'border-box',
                                    }}>
                                        Data

                                    </div>

                                </div>

                            </div>

                            {/* Bottom Left */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '46px', padding: '30px 32px', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', border: 'var(--card-border)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', background: 'var(--dashboard-home-card-bg)', boxSizing: 'border-box' }}>

                                {/* SVG Illustration */}
                                <div style={{
                                    transform: 'unset', width: '140%', maxWidth: '417px', boxSizing: 'border-box', display: ' block'
                                }}>

                                    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="225" fill="none" viewBox="0 0 520 225">

                                        <g>
                                            <rect x="40" y="183" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="176" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="169" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="162" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="155" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="148" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="141" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="134" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="127" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                            <rect x="40" y="120" width="40" height="7" rx="1" fill="#1e3a8a" opacity="0.99" />
                                        </g>

                                        <g>
                                            <rect x="140" y="183" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="176" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="169" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="162" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="155" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="148" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="141" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="134" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="127" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="120" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="113" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="106" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="99" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="92" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="85" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                            <rect x="140" y="78" width="40" height="7" rx="1" fill="#2563eb" opacity="0.64" />
                                        </g>

                                        <g>
                                            <rect x="240" y="183" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="176" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="169" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="162" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="155" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="148" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="141" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="134" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="127" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="120" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="113" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="106" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                            <rect x="240" y="99" width="40" height="7" rx="1" fill="#3b82f6" opacity="0.34" />
                                        </g>

                                        <g>
                                            <rect x="340" y="183" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="176" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="169" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="162" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="155" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="148" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="141" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="134" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="127" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="120" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="113" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="106" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="99" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="92" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="85" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="78" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="71" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="64" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                            <rect x="340" y="57" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.92" />
                                        </g>

                                        <g>
                                            <rect x="440" y="183" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="176" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="169" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="162" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="155" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="148" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="141" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="134" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="127" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="120" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="113" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="106" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="99" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="92" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                            <rect x="440" y="85" width="40" height="7" rx="1" fill="#93c5fd" opacity="0.64" />
                                        </g>

                                        <text x="260" y="14" fontFamily="monospace" fontSize="11" fill="#0C75F7" textAnchor="middle" fontWeight="bold">METRICS</text>

                                        <rect x="10" y="22" width="500" height="198" rx="4" stroke="#2b6cb0" strokeWidth="1.2" fill="none" opacity="0.7" />
                                    </svg>

                                </div>
                                {/* Texts + Tag */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 'auto', justifyContent: 'center', maxWidth: '584px', boxSizing: 'border-box' }}>
                                    {/* Texts */}
                                    <div style={{ textAlign: 'left', fontSize: '20px', marginBottom: '24px', boxSizing: 'border-box', display: 'block' }}>
                                        {/* Title */}
                                        <h2 style={{ display: 'inline', color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                            Data Feature. &nbsp;
                                        </h2>
                                        {/* Description */}
                                        <h5 style={{ display: 'inline', color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '500', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                            ea nostrud ullamco excepteur incididunt cillum minim elit nisi veniam Lorem elit

                                        </h5>

                                    </div>

                                    {/* Tag */}
                                    <div style={{
                                        display: 'inline-flex', gap: '8px', alignItems: 'center', height: '28px', padding: '0 6px', fontSize: '14px', fontWeight: '550', color: 'var(--text)', letterSpacing: '.2px', whiteSpace: 'nowrap', background: 'var(--dashboard-home-bg)', borderRadius: '6px', boxSizing: 'border-box',
                                    }}>
                                        Metrics

                                    </div>

                                </div>

                            </div>

                            {/* Bottom Right */}
                            <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 1', gap: '46px', padding: '30px 32px', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', border: 'var(--card-border)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, .1)', background: 'var(--dashboard-home-card-bg)', boxSizing: 'border-box' }}>

                                {/* SVG Illustration */}
                                <div style={{
                                    transform: 'unset', width: '100%', maxWidth: 'none', boxSizing: 'border-box', display: ' block', maskImage: 'linear-gradient(180deg, white 50%, transparent)', transformOrigin: '0 0', margin: 0, alignSelf: 'flex-start', maxHeight: '230px',
                                }}>

                                    <svg width="525" height="225" viewBox="0 0 520 328" xmlns="http://www.w3.org/2000/svg">

                                        <rect width="100%" height="100%" fill="transparent" />

                                        <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#neon-glow)">
                                            <path d="M 140 120 L 210 160 L 140 200" stroke=" var(--text)" strokeWidth="12" />
                                            <path d="M 360 100 L 360 220" stroke=" var(--text)" strokeWidth="12" />
                                            <path d="M 120 270 C 120 270, 260 285, 400 270" stroke=" var(--text)" strokeWidth="14" />
                                        </g>

                                    </svg>

                                </div>
                                {/* Texts + Tag */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 'auto', justifyContent: 'center', maxWidth: '584px', boxSizing: 'border-box', }}>
                                    {/* Texts */}
                                    <div style={{ textAlign: 'left', fontSize: '20px', marginBottom: '24px', boxSizing: 'border-box', display: 'block' }}>
                                        {/* Title */}
                                        <h2 style={{ display: 'inline', color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                            Embedded AI. &nbsp;
                                        </h2>
                                        {/* Description */}
                                        <h5 style={{ display: 'inline', color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '500', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                            Scroll down and discover all features on how 404Job AI helps you find a job.

                                        </h5>

                                    </div>
                                    {/* Tag */}
                                    <div style={{
                                        display: 'inline-flex', gap: '8px', alignItems: 'center', height: '28px', padding: '0 6px', fontSize: '14px', fontWeight: '550', color: 'var(--text)', letterSpacing: '.2px', whiteSpace: 'nowrap', background: 'var(--dashboard-home-bg)', borderRadius: '6px', boxSizing: 'border-box',
                                    }}>
                                        AI

                                    </div>

                                </div>

                            </div>


                        </div>

                    </div >


                    {/* Feature 5 : AI */}
                    < div className="feature5-section" style={{ padding: '224px 24px', position: 'relative', maxWidth: '100vw', overflowX: 'hidden', overflowY: 'hidden', boxSizing: 'border- box', display: 'block' }}>

                        {/* Feature 5 : Title Top */}
                        < div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '48px', alignItems: 'center', maxWidth: '600px', margin: '0 auto', boxSizing: 'border-box' }}>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '46px', background: 'radial-gradient(13.65% 50% at center, rgba(245, 176, 48, 0.1) 0, rgba(255, 182, 103, 0) 100%)', boxSizing: 'border-box', width: '100%' }}>
                                {/* Left Line */}
                                <div style={{
                                    flex: 1, height: '2px', background: `linear-gradient(-90deg, var(--gradient-start) 0%, var(--gradient-middle) 16.5%, var(--gradient-end) 100%)`
                                }} />

                                {/* Text AI */}
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', padding: '0 12px', fontSize: '14px',
                                    fontWeight: '500', lineHeight: '160%', color: 'var(--ai-text-color)', justifyContent: 'center'
                                }}>
                                    AI
                                </span>

                                {/* Right Line */}
                                <div style={{
                                    flex: 1, height: '2px', background: `linear-gradient(-270deg, var(--gradient-start) 0%, var(--gradient-middle) 16.5%, var(--gradient-end) 100%)`
                                }} />
                            </div>
                            {/* Title */}
                            <div style={{ textAlign: 'center', maxWidth: '600px', scrollMarginTop: 'calc(76px + (2 * 16px))', display: 'block', boxSizing: 'border-box' }}>
                                <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'center' }}>
                                    Meet <span style={{ color: 'var(--ai-text-color)' }}>404</span>, our AI.
                                </h2>
                                {/* Description */}
                                <p style={{ color: '#6a6b6c', fontSize: '20px', lineHeight: 'normal', fontWeight: '550', letterSpacing: '.2px', margin: 0, marginTop: '1px', textAlign: 'center' }}>
                                    Here to help you in your job search.
                                </p>

                            </div>
                        </div >

                        {/* Illustration */}
                        < div className="feature5-illustration" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', marginTop: '120px', height: '450px', position: 'relative' }}>

                            <div className="feature5-card" style={{
                                position: 'absolute', top: '50%',
                                left: '50%', zIndex: 1, boxSizing: 'content-box', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start', width: '1048px', padding: '8px', background: 'var(--card-bg-gradient)', backdropFilter: 'blur(2px)', border: 'var(--card-border)', borderRadius: '16px', boxShadow: 'var(--card-shadow)', maskImage: 'linear-gradient(180deg, #d9d9d9 90%, rgba(217, 217, 217, 0) 90%)', transform: 'translate3d(-50%, calc(-50% - 50px), 0)'
                            }}>
                                <div style={{
                                    height: '500px', position: 'relative',
                                    overflow: 'hidden', alignSelf: 'stretch', backgroundImage: 'var(--inner-bg)', backgroundSize: '3px 3px', border: 'var(--inner-border)',
                                    borderRadius: '16px', boxShadow: 'var(--inner-shadow)', boxSizing: 'border-box', display: 'block'
                                }}>

                                    <div style={{ display: 'block', boxSizing: 'border-box' }}>

                                        <img src="/ia-home.png" alt="placeholder" style={{ borderRadius: '16px', width: '100%', cursor: 'pointer' }} />
                                    </div>
                                </div>

                            </div>

                        </div >

                        {/* Features AI */}
                        <div className="feature5-features-row" style={{ display: 'flex', gap: '64px', maxWidth: '1204px', padding: '40px 24px', margin: '0 auto' }}>

                            <span style={{ padding: '32px', fontSize: '16px', fontStyle: 'normal', fontWeight: '500', lineHeight: '160%', color: 'var(--text-subtle)', boxSizing: 'border-box', justifyContent: 'left' }}>
                                <span style={{ color: 'var(--text)', fontWeight: '550' }}>Find The Best Recommendations</span><br />
                                Choose your job preferences and let 404 shows the best ones for you.
                            </span>

                            <span style={{ padding: '32px', fontSize: '16px', fontStyle: 'normal', fontWeight: '500', lineHeight: '160%', color: 'var(--text-subtle)', boxSizing: 'border-box', justifyContent: 'left' }}>
                                <span style={{ color: 'var(--text)', fontWeight: '550' }}>Offers Picked Wisely</span><br />
                                404 scrap across multiple offers and pick the ones you're really been looking for.
                            </span>

                            <span style={{ padding: '32px', fontSize: '16px', fontStyle: 'normal', fontWeight: '500', lineHeight: '160%', color: 'var(--text-subtle)', boxSizing: 'border-box', justifyContent: 'left' }}>
                                <span style={{ color: 'var(--text)', fontWeight: '550' }}>A Personnal Assistant</span><br />
                                404 will always keep in mind your choices and adjust offers everytime.
                            </span>

                        </div>

                    </div >



                </div >



                {/* CALL TO ACTION */}
                < CTA />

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
        </div>
    );
};

export default Home;