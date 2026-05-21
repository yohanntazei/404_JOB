// components/offer-detail-view.jsx
import ReactMarkdown from 'react-markdown';

const OfferDetailView = ({ offer }) => {

    const {
        // Offer Proprieties
        id,
        title,
        company,
        publishedAt,
        description,
        salary,
        skills,
        location,
        contractType,
        remoteType,
        companyType,
        experience,
        companyLogo,
    } = offer;

    return (
        // Page
        <div style={pageStyle}>
            <header style={headerStyle}>
                <div style={logoContainerStyle}>
                    {companyLogo ? (
                        <img src={companyLogo} alt={`${company} logo`} style={logoStyle} />
                    ) : (
                        <img src="/404.png" alt={`${company} logo`} style={logoStyle} />
                    )}
                </div>
                {/* Offer Content */}
                <div style={headerInfoStyle}>
                    <h1 style={titleStyle}>{title}</h1>
                    <p style={companyStyle}>{company}</p>
                    <div style={metaRowStyle}>
                        {contractType && <span style={tagStyle}>{contractType}</span>}
                        {location && <span style={locationTagStyle}>{location}</span>}
                        {salary && <span style={tagStyle}>{salary}</span>}
                        {remoteType && <span style={tagStyle}>{remoteType}</span>}
                        {experience !== undefined && (
                            <span style={tagStyle}>{experience} year{experience > 1 ? 's' : ''} exp.</span>
                        )}
                    </div>
                    <div style={dateStyle}>Published on {publishedAt}</div>
                </div>
            </header>

            <section style={sectionStyle}>
                <h2 style={sectionTitleStyle}>Description</h2>
                <div style={descriptionStyle}>
                    <ReactMarkdown>{/[.!?»"']$/.test(description?.trim()) ? description : description + '...'}</ReactMarkdown>
                </div>
            </section>

            {skills && skills.length > 0 && (
                <section style={sectionStyle}>
                    <h2 style={sectionTitleStyle}>Skills</h2>
                    <div style={skillsContainerStyle}>
                        {skills.map((skill, idx) => (
                            <span key={idx} style={skillTagStyle}>{skill}</span>
                        ))}
                    </div>
                </section>

                // ???????????????????????????????????????????????????????????
            )}


        </div>
    );
};

// Styles
const pageStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    fontFamily: "'Syne', sans-serif",
    color: '#333',
};

const headerStyle = {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    marginBottom: '32px',
    background: '#fff',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    border: '1px solid #eee',
};

const logoContainerStyle = {
    flexShrink: 0,
    width: '80px',
    height: '80px',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const logoStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
};

const placeholderLogoStyle = {
    width: '100%',
    height: '100%',
    backgroundColor: '#eee',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const placeholderTextStyle = {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#888',
};

const headerInfoStyle = { flex: 1 };

const titleStyle = {
    fontSize: '1.8rem',
    fontWeight: 700,
    margin: '0 0 4px',
    color: '#111',
};

const companyStyle = {
    fontSize: '1.2rem',
    fontWeight: 600,
    color: '#444',
    margin: '0 0 12px',
};

const metaRowStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '8px',
};

const tagStyle = {
    background: 'transparent',
    border: '1px solid #FF9F17',
    color: '#FF8C00',
    padding: '0.28rem 0.85rem',
    borderRadius: '9999px',
    fontSize: '0.78rem',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.2s'
};

const dateStyle = {
    fontSize: '0.85rem',
    color: '#666',
};

const sectionStyle = {
    background: '#fff',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    border: '1px solid #eee',
};

const sectionTitleStyle = {
    fontSize: '1.2rem',
    fontWeight: 700,
    marginTop: 0,
    marginBottom: '16px',
    color: '#111',
};

const descriptionStyle = {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#555',
};

const skillsContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
};

const locationTagStyle = {
    background: 'transparent',
    border: '1px solid #38BDF8',
    color: '#0284C7',
    padding: '0.28rem 0.85rem',
    borderRadius: '9999px',
    fontSize: '0.78rem',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.2s'
};

const skillTagStyle = {
    background: 'transparent',
    border: '1px solid #BC77EC',
    color: '#7D3EE4',
    padding: '0.28rem 0.85rem',
    borderRadius: '9999px',
    fontSize: '0.78rem',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.2s'
};


export default OfferDetailView;