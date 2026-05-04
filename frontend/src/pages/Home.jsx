import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useRef } from "react";
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/footer';
import Selector from '../components/selector';
import Carousel from '../components/carousel';
import NavBar from '../components/navbar';
import CTA from '../components/cta';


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
    const { dark, toggleTheme } = useTheme();
    const [activeCategory, setActiveCategory] = useState('Software');
    const carouselRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'DM Sans', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>

            {/* NAV */}
            <NavBar />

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
                        borderRadius: '0.625rem', textDecoration: 'none',
                        fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.95rem',
                        boxShadow: '0 0 30px rgba(255,140,0,0.2)',
                        transition: 'all 0.2s', letterSpacing: '0.01em',
                    }}
                        onMouseEnter={e => { e.target.style.background = '#FF8C00'; e.target.style.boxShadow = '0 0 60px rgba(255,140,0,0.5)'; e.target.style.transform = 'none'; }}
                        onMouseLeave={e => { e.target.style.background = '#FF8C00'; e.target.style.boxShadow = '0 0 30px rgba(255,140,0,0.2)'; e.target.style.transform = 'none'; }}>
                        Looking for a Job →
                    </Link>

                    <button style={{
                        background: 'rgba(255,255,255,0.04)',
                        color: 'var(--text)',
                        border: '1px solid var(--text-subtle)',
                        padding: '0.875rem 2.25rem',
                        borderRadius: '0.625rem',
                        fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem',
                        cursor: 'pointer', transition: 'all 0.2s',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--border-subtle)'; e.currentTarget.style.borderColor = 'var(--border-subtle)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'var(--text-subtle)'; }}>
                        See analytics
                    </button>

                </div>
            </header>

            {/* STATS */}
            <section style={{
                borderTop: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)',
                padding: '3.5rem 2rem',
                display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap',
                background: 'var(--home-stats-bg)', fontWeight: '550'
            }}>
                <StatCard value="XXX+" label="Offers" />
                <StatCard value="< 5s" label="Quick as never" />
                <StatCard value="500 MB" label="Max Local Model" />
                <StatCard value="1 req/s" label="Rate limit" />
            </section>

            {/* FEATURES */}
            <div style={{ maxWidth: '100vw', padding: '224px 24px', position: 'relative', overflowX: 'hidden', boxSizing: 'border-box', display: 'block' }}>

                {/* Feature 1 : All-in-one */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scrollbarWidth: 'none', boxSizing: 'border-box' }}>
                    {/* Title */}
                    <div style={{ textAlign: 'center', marginBottom: '64px', scrollMarginTop: 'calc(76px + (2 * 16px))', boxSizing: 'border-box', color: 'var(--text)' }}>

                        <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'center' }}>
                            Take shortcuts, not detours.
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
                                src="https://picsum.photos/seed/1777885110680/1148/649"
                                alt="Everything all-in-one"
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
                <div style={{ display: 'grid', gap: '85px', width: '1400px', maxWidth: '150%', margin: '0 auto', overflow: 'hidden', boxSizing: 'border-box', gridTemplateRows: 'auto', gridTemplateColumns: '440px auto', marginTop: '300px' }}>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', alignItems: 'flex-start', justifyContent: 'center', maxWidth: '320px', padding: '24px', background: 'linear-gratient(to bottom, transparent, transparent 50%', boxSizing: 'border-box' }}>

                        <div style={{ scrollMarginTop: 'calc(76px + (2 * 16px))', boxSizing: 'border-box', display: 'block' }}>
                            {/* Title */}
                            <h2 style={{ color: 'var(--text)', fontSize: '20px', lineHeight: 'normal', fontWeight: '600', letterSpacing: '.2px', margin: 0, textAlign: 'left' }}>
                                Add your skills.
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
                                    onMouseEnter={e => { e.target.style.borderColor = 'rgba(255,140,0,0.3)'; e.target.style.color = '#FF8C00'; }}
                                    onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-subtle)'; }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Image Feature 2 */}
                    <div style={{ height: '150%', maxWidth: '150%', paddingLeft: '24px', overflow: 'hidden', boxSizing: 'border-box', display: 'block' }}>
                        <img src="https://picsum.photos/seed/1777885110680/1148/649" alt="Skills" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '10px', minWidth: '679px' }} />

                    </div>
                </div>

                {/* Feature 3 : Browse Jobs */}
                <div style={{ rowGap: '40px', columnGap: '40px', padding: '224px 0px 224px 0px', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '100%', marginRight: '400px', overflow: 'hidden', boxSizing: 'border-box' }}>
                    {/* Feature 3 : Container Top */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 'calc(1400px + 0px)', margin: '0 auto 0 auto', boxSizing: 'border-box' }}>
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
                    <div style={{ padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 'calc(1400px + 0px)', margin: '0 auto', boxSizing: 'border-box' }}>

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
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" style={{ color: 'var(--text)', width: '16px', height: '16px', overflowClipMargin: 'content-box', overflow: 'hidden' }}><path stroke="var(--text)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.25 12.25 5.75 8l4.5-4.25" ></path></svg>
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
                <div style={{ padding: '50px 24px', position: 'relative', maxWidth: '100%', overflowX: 'hidden', boxSizing: 'border-box', display: 'block' }}>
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
                        <div style={{ gridTemplateAreas: '"top top" "left right"', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto auto', gap: '40px', boxSizing: 'border-box' }}>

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
                                            src="/offers-img.png" alt="Offers clears and simple"
                                            style={{ display: 'block', maxWidth: '100%', height: 'auto', boxSizing: 'border-box', width: '100%', overflowClipMargin: 'content-box', overflow: 'clip', aspectRatio: 'auto auto / auto', margin: 0 }} />


                                    </div>

                                </div>

                            </div>

                            {/* Feature 4 : Left Card Wrapper */}
                            <div style={{ overflow: 'hidden', background: 'var(--background-selector)', border: '1px solid var(--border-strong)', borderRadius: '12px', boxShadow: 'inset 0 1px 0 0 var(--border-strong)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gridArea: 'left' }}>
                                {/* Above video */}
                                <video
                                    style={{ color: 'transparent', alignSelf: 'flex-end', maskImage: 'linear-gradient(180deg, #d9d9d9 73.71%, rgba(217, 217, 217, 0) 91.16%)', display: 'block', maxWidth: '100%', height: 'auto', width: '582px', aspectRatio: 'auto 582 / auto', overflowClipMargin: 'content-box', overflow: 'clip' }}
                                    src="/compagny-video.mp4" alt="" loop autoPlay muted />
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
                                        src="/quotes-bg.png" alt="Quotes of our users.">

                                    </img>

                                    {/* Interactive texts Wrapper */}
                                    <div style={{ position: 'absolute', top: 0, left: '20px', right: '20px', minWidth: '380px', height: '100%', maxHeight: '278px', display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'space-between', gap: '0', padding: '20px', boxSizing: 'border-box', margin: '0 auto', overflow: 'auto', overflowX: 'hidden', overflowY: 'auto', scrollSnapType: 'y mandatory', scrollbarWidth: 'none' }}>

                                        {/* Texts Container */}
                                        <div style={{ maxWidth: '90%', fontSize: '18px', fontStyle: 'normal', fontWeight: '550', lineHeight: '160%', lineHeight: '160%', color: 'var(--text-subtle)', letterSpacing: '.2px', boxSizing: 'border-box', display: 'block', gap: '80px', padding: '24px', color: '#acacad', maxHeight: '300px' }}>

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

                </div>

            </div>



            {/* CALL TO ACTION */}
            <CTA />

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

export default Home;