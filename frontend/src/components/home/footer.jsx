// components/footer.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <footer style={{
            fontFamily: "'DM Sans', sans-serif",
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '96px',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: '96px',
            overflow: 'hidden',
            background: 'var(--footer-bg)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--border-strong)',
            boxShadow: '0 -4px 10px 0 rgba(0, 0, 0, .11)',
            boxSizing: 'border-box'
        }}>
            {/* Triple Grid Columns */}
            <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(144px, 1fr))', gap: '32px', width: '100%', maxWidth: '1064px', paddingTop: '96px', paddingLeft: '24px', boxSizing: 'border-box' }}>
                {/* Column 1 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    {/* Title */}
                    <div style={{ fontSize: '14px', fontStyle: 'normal', fontWeight: '600', lineHeight: '160%', color: 'var(--text)', letterSpacing: '.2px' }}>
                        Search a Job
                    </div>
                    {/* Links */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[['AI Engineer', '/search'], ['Data Scientist', '/search'], ['Cloud Engineer', '/search'], ['DevOps Engineer', '/search'], ['Full-Stack Developer', '/search'], ['Cybersecurity Analyst', '/search']].map(([label, to]) => (
                            <Link key={label} to={to} style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                                onMouseLeave={e => e.target.style.color = 'var(--text-subtle)'}>{label}</Link>
                        ))}
                    </div>
                </div>
                {/* Column 2 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    {/* Title */}
                    <div style={{ fontSize: '14px', fontStyle: 'normal', fontWeight: '600', lineHeight: '160%', color: 'var(--text)', letterSpacing: '.2px' }}>
                        Blog
                    </div>
                    {/* Links */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[['Upgrade Your CV', '/blog'], ['Write The Right Letter', '/blog'], ['Show Your Skills', '/blog'], ['Salary: Still A Taboo ?', '/blog'], ['Upscale Your NetWork', '/blog'], ['AI Will Replace You ?', '/blog']].map(([label, to]) => (
                            <Link key={label} to={to} style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                                onMouseLeave={e => e.target.style.color = 'var(--text-subtle)'}>{label}</Link>
                        ))}
                    </div>
                </div>
                {/* Column 3 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    {/* Title */}
                    <div style={{ fontSize: '14px', fontStyle: 'normal', fontWeight: '600', lineHeight: '160%', color: 'var(--text)', letterSpacing: '.2px' }}>
                        404Job Company
                    </div>
                    {/* Links */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[['Manifesto', '/'], ['Careers', '/'], ['Terms Of Service', '/'], ['Privacy Policy', '/'], ['RGPD', '/'], ['Contact', '/']].map(([label, to]) => (
                            <Link key={label} to={to} style={{ color: 'var(--text-subtle)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                                onMouseLeave={e => e.target.style.color = 'var(--text-subtle)'}>{label}</Link>
                        ))}
                    </div>
                </div>

            </div>
            {/* Newsletter Section */}
            <div className="footer-newsletter" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: '24px', width: '100%', maxWidth: '1064px', padding: '48px 24px 24px 24px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', lineHeight: '160%', color: '#9c9c9d', letterSpacing: '.2px', borderTop: '1px solid var(--border-strong)', boxSizing: 'border-box' }}>

                {/* Description */}
                <div style={{ maxWidth: '260px', boxSizing: 'border-box' }}>
                    <div style={{ color: 'var(--text)', margin: 0 }}>Suscribe to our newsletter.</div>
                    <p>Get updates and news in your inbox. <br />We promise : No SPAM.</p>
                </div>

                {/* Form */}
                <div style={{ maxWidth: '430px', display: 'block' }}>
                    <form action="submit" className="footer-form" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', color: 'rgba(255,255,255,.4)', boxSizing: 'border-box' }}>
                        <div>
                            {/* Input email address */}
                            <div style={{ position: 'relative', display: 'block' }}>
                                <input type="email" placeholder='idriss@404job.com' style={{ position: 'relative', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontStyle: 'normal', fontWeight: '500', color: 'var(--text)', background: 'var(--login-input-muted)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', outline: 'none', transition: 'color .3s ease, border .3s ease' }} />
                            </div>

                        </div>
                        {/* Submit button */}
                        <div
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            style={{ zIndex: '2', position: 'relative', width: '100%', boxSizing: 'border-box' }}>
                            <input type="submit" value="Subscribe" style={{ WebkitAppearance: 'button', position: 'relative', zIndex: '1', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '42px', padding: '8px 12px', fontSize: '14px', fontWeight: '500', lineHeight: '20px', color: 'var(--btn-text)', letterSpacing: '.2px', background: 'var(--btn-bg)', border: '1px solid var(--login-input-muted)', borderRadius: '8px', opacity: '.9', transition: 'color .3s ease-in-out, background-color .3s ease-in-out, transform .1s ease-in-out', transform: isHovered ? 'scale(1.02)' : 'scale(1)', cursor: 'pointer' }} />
                            <span style={{ position: 'absolute', right: 0, left: 0, zIndex: 0, width: '100%', height: '75%', background: 'conic-gradient(from 136.95deg at 50% 50%, #EF8354 -55.68deg, #EF8354 113.23deg, #EF8354 195deg, #82FF9E 304.32deg, #EF8354 473.23deg)', filter: 'blur(32px)', borderRadius: '6px', opacity: isHovered ? 0.6 : 0, transition: 'opacity .3s ease-in-out', transform: 'translateZ(0)', willChange: 'opacity', }}></span>

                        </div>
                        {/* Legal Notice */}
                        <span style={{ gridColumn: 'span 2', fontSize: '12px', fontWeight: '400', lineHeight: '18px', letterSpacing: '.4px', boxSizing: 'border-box', color: 'var(--text-subtle)' }}>
                            By submitting your email adress, you agree to receive 404Job's monthly newsletter. For more information, please read our <a href="/" style={{ color: 'var(--text-subtle)', textDecorationLine: 'none', boxSizing: 'border-box' }}>privacy policy</a>. You can always withdraw your consent.
                        </span>
                    </form>

                </div>
            </div>
        </footer>


    );
};

export default Footer;